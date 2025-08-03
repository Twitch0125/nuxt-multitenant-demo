import type { H3Event } from 'h3'

export async function getSubdomainData( event: H3Event) {
  const param = getRouterParam(event, 'subdomain')
  return {data: `data for subdomain: ${param}`}
}
