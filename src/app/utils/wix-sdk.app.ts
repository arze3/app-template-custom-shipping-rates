
import { createClient, AppStrategy } from '@wix/sdk';
import { shippingRates } from '@wix/ecom/service-plugins';

export const wixAppClient = createClient({
  auth: AppStrategy({
    appId: process.env.WIX_APP_ID!,
    publicKey: process.env.WIX_APP_JWT_KEY!,
  }),
  modules: { shippingRates },
});
