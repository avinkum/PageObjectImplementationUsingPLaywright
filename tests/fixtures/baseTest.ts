import fs from 'fs';
import path from 'path';

import testBase, { expect as baseExpect } from './test';

type BaseFixtures = {};

function sanitizeName(name: string) {
    return name.replace(/[<>:"/\\|?*]/g, '_').replace(/\s+/g, '_');
}

export const test = testBase.extend<BaseFixtures>({
    // Internal fixture to capture console logs and attach them to the test report
    _captureLogs: async ({page}, use, testInfo) => {
        const safeName = sanitizeName(testInfo.title || 'test');
        const dir = path.join(
            process.cwd(),
            'test-results',
            safeName + `-${testInfo.workerIndex}`,
        );
        fs.mkdirSync(dir, {recursive: true});
        const logPath = path.join(dir, 'console.log');
        const stream = fs.createWriteStream(logPath, {flags: 'a'});

        const listener = (msg: any) => {
            try {
                stream.write(
                    `[${new Date().toISOString()}] [${msg.type()}] ${msg.text()}\n`,
                );
            } catch (e) {
                // ignore logging errors
            }
        };

        page.on('console', listener);

        try {
            await use();
        } finally {
            page.off('console', listener);
            stream.end();
            try {
                // attach the console log file to the test results
                await testInfo.attach('console-log', {
                    path: logPath,
                    contentType: 'text/plain',
                });
            } catch (e) {
                // attaching is best-effort
            }
        }
    },
});

export const expect = baseExpect;
export default test;
