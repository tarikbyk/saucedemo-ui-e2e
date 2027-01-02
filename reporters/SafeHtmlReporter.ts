import type {
    Reporter,
    FullConfig,
    FullResult,
    Suite,
} from '@playwright/test/reporter';

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export default class SafeHtmlReporter implements Reporter {
    private suite!: Suite;

    onBegin(_config: FullConfig, suite: Suite): void {
        this.suite = suite;
    }

    private escapeHtml(value: string): string {
        return value
            .replaceAll('&', '&amp;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;')
            .replaceAll('"', '&quot;')
            .replaceAll("'", '&#39;');
    }

    onEnd(result: FullResult): void {
        const tests = this.suite.allTests();

        const rows = tests.map((test) => {
            const duration = test.results.reduce(
                (sum, attempt) => sum + attempt.duration,
                0,
            );

            const retries = Math.max(test.results.length - 1, 0);

            const outcome = test.outcome();

            const status = {
                expected: 'Passed',
                unexpected: 'Failed',
                flaky: 'Flaky',
                skipped: 'Skipped',
            }[outcome];

            return `
                <tr>
                    <td>${this.escapeHtml(test.title)}</td>
                    <td class="${outcome}">${status}</td>
                    <td>${duration} ms</td>
                    <td>${retries}</td>
                </tr>
            `;
        }).join('');

        const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Playwright CI Report</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 40px;
            color: #24292f;
        }
        table {
            width: 100%;
            border-collapse: collapse;
        }
        th, td {
            padding: 12px;
            border: 1px solid #d0d7de;
            text-align: left;
        }
        th { background: #f6f8fa; }
        .expected { color: #1a7f37; }
        .unexpected { color: #cf222e; }
        .flaky { color: #9a6700; }
        .skipped { color: #656d76; }
    </style>
</head>
<body>
    <h1>Playwright CI Report</h1>
    <p>Overall status: ${result.status}</p>
    <p>Total tests: ${tests.length}</p>
    <table>
        <thead>
            <tr>
                <th>Test</th>
                <th>Status</th>
                <th>Duration</th>
                <th>Retries</th>
            </tr>
        </thead>
        <tbody>
            ${rows}
        </tbody>
    </table>
</body>
</html>`;

        const outputDir = 'ci-report';

        mkdirSync(outputDir, { recursive: true });

        writeFileSync(
            join(outputDir, 'index.html'),
            html,
            'utf8',
        );
    }
}