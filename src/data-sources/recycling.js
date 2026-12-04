// databridge stores these list columns as JSON text, e.g. '["retail", "store"]'
const parseList = (value) => typeof value === 'string' ? JSON.parse(value) : value;

export default {
  id: 'recycling',
  type: 'http-get',
  dependent: 'none',
  resettable: false,
  url: 'https://api-prod.phila.gov/databridge-api/v1/get',
  options: {
    params: {
      table: 'recycling_and_donations',
      where: "hide_on_finder is null or hide_on_finder not in ('TRUE', 'true', 'True', 'T')",
      // set from .env.local for local dev and from a GitHub secret in the deploy workflows
      client_id: import.meta.env.VITE_GATEWAY_CLIENT_ID,
    },
    // moves the gateway's features to where pinboard reads them, with list columns as arrays
    success: function(data) {
      data.features = data.data.features;
      for (let feature of data.features) {
        feature.properties.services_offered = parseList(feature.properties.services_offered);
        feature.properties.tags = parseList(feature.properties.tags);
      }
    },
  },
};
