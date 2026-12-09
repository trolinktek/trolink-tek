import {NextResponse} from 'next/server';
import {products} from './src/products-full-data.js';

const productRoutes = new Map(products.map(product => [product.id, product.local_url]));

export function middleware(request) {
  const url = new URL(request.url);
  const path = url.pathname;
  if (path === '/products/detail' || path === '/products/detail/') {
    const canonical = productRoutes.get(url.searchParams.get('id'));
    if (canonical) {
      url.pathname = canonical;
      url.searchParams.delete('id');
      return NextResponse.redirect(url, 308);
    }
  }
  // Next redirect patterns accept an optional trailing slash, so a /blog ->
  // /blog/ rule would also redirect /blog/ to itself. Compare the raw path.
  if (path !== '/' && !path.endsWith('/') && !/\.[^/]+$/.test(path)) {
    url.pathname += '/';
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {matcher: ['/((?!api(?:/|$)|_next(?:/|$)).*)']};
