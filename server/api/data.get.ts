export default eventHandler((event) => {
  const reqURL = getRequestURL(event)
  //ex: subdomain.myapp.vercel.com
  const subdomain = reqURL.host.split('.')[0]

  // make a request to our subdomain aware endpoints. No HTTP request will actually be made. Nitro will do a function call instead.
  return $fetch(`/s/${subdomain}/data`)
})
