export default eventHandler(async (event) => {
  return await getSubdomainData(event)
})
