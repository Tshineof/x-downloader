export function isValidUrl(url: string): boolean {
    const trimmedUrl  = url.trim();
    if (trimmedUrl .length === 0) {
        return false;
    }
    if (trimmedUrl .startsWith('http://') || trimmedUrl .startsWith('https://')) {
        return true;
    }
    return false;
  }