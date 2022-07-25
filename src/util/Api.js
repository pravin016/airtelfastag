
const API_ROUTE = 'https://inv.rediansoftware.in/api';
export const loginAPI = 'https://inv.rediansoftware.in/web/session/authenticate'

export const headers = {
    // Accept: 'application/json',
    // 'Content-Type': 'application/json',
    // Authorization: '',
    headers: {
        'key-api': '16C5BB7JWYZGQ9TUV2R0CRH7P106Z8LF'
    }
};
export const apiURL = {

    delete_product: `${API_ROUTE}/product.template/2066`,
    getting_product: `${API_ROUTE}/product.template/search?domain=[(%27id%27,%27in%27,[2068,2069,2070])]&fields=[%27name%27,%27description%27,%27product_variant_ids%27]`,
    transfer_listing: `${API_ROUTE}/stock.picking/search?limit=10`,
    user_listing: `${API_ROUTE}/res.users/search?`,
    search_transfer_by_reference: `${API_ROUTE}/stock.picking/search?`,
    search_transfer_by_reference: `${API_ROUTE}/stock.picking/search?`,
    search_userEmployee: `${API_ROUTE}/res.users/search?domain=[(%27login%27,%27=%27,%277080877959%27)]`,
    search_userPromoter: `${API_ROUTE}/res.users/search?domain=[(%27rs_promoter%27,%27=%27,%27true%27)]`,
}