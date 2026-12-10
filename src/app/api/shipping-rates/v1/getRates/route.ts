
import { wixAppClient } from '@/app/utils/wix-sdk.app';

wixAppClient.shippingRates.provideHandlers({
  async getShippingRates({ metadata }) {
    return {
      shippingRates: [
        {
          code: 'target-budget-test',
          title: 'Test Delivery',
          cost: {
            price: '1',
            currency: metadata.currency!,
          },
        },
      ],
    };
  },
});

export async function POST(request: Request) {
  return wixAppClient.servicePlugins.processRequest(request);
}
