<script setup lang="ts">

// /api/data will proxy requests to return subdomain/tenant specific data.
// `server: false` is just so the request shows in the network panel.
const pageData = await useFetch('/api/data', {server: false})

</script>

<template>
  <div>
      <h1>App loaded</h1>
      <pre>
{{pageData.data}}
      </pre>
      <p>Check the network panel to see the request</p>
  </div>
</template>
