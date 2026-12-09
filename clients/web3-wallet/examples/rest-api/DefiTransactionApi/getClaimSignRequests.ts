import { Web3Wallet, Web3WalletRestAPI, WEB3_WALLET_REST_API_PROD_URL } from '../../../src';

const configurationRestAPI = {
    apiKey: process.env.API_KEY ?? '',
    apiSecret: process.env.API_SECRET ?? '',
    basePath: process.env.BASE_PATH ?? WEB3_WALLET_REST_API_PROD_URL,
};
const client = new Web3Wallet({ configurationRestAPI });

async function getClaimSignRequests() {
    try {
        const response = await client.restAPI.getClaimSignRequests({
            address: 'address_example',
            claimType: Web3WalletRestAPI.GetClaimSignRequestsClaimTypeEnum.claimType_example,
        });

        const rateLimits = response.rateLimits!;
        console.log('getClaimSignRequests() rate limits:', rateLimits);

        const data = await response.data();
        console.log('getClaimSignRequests() response:', data);
    } catch (error) {
        console.error('getClaimSignRequests() error:', error);
    }
}

getClaimSignRequests();
