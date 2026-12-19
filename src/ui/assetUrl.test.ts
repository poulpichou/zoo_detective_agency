import {expect,test} from 'vitest';
import {assetUrl} from './assetUrl';
test('canonical catalogue paths resolve for root, relative and nested deployment',()=>{
 const path='/assets/cities/snowflake.webp';
 expect(assetUrl(path,'/')).toBe(path);
 expect(assetUrl(path,'./')).toBe('./assets/cities/snowflake.webp');
 expect(assetUrl(path,'/zoo_detective_agency/')).toBe('/zoo_detective_agency/assets/cities/snowflake.webp');
 expect(assetUrl('https://example.org/picture.webp','./')).toBe('https://example.org/picture.webp');
});
