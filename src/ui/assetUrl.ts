// Catalogue paths remain canonical, independent of where the beta is hosted.
export function assetUrl(path:string,base=import.meta.env.BASE_URL):string{
 return path.startsWith('/assets/')?base.replace(/\/$/,'')+path:path;
}
