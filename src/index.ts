import { input } from '@inquirer/prompts';
import { isValidUrl } from './utils/validateUrl';
async function main() {
    const rawUrl = await input({
        message: '请输入下载链接',
    })
    const url = rawUrl.trim();
    // 验证链接是否合法
    if (!isValidUrl(url)) {
        console.error('无效的链接，请重新输入');
        return;
    }
    console.log('链接合法，开始下载...');
    
    
}
main();