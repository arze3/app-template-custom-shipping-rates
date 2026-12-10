import { getShippingAppData } from '@/app/actions/app-data';
import { calculatePrice } from '@/app/utils/shipping-calculator';
import { wixAppClient } from '@/app/utils/wix-sdk.app';

wixAppClient.shippingRates.provideHandlers({
  async getShippingRates({ request, metadata }) {
    const appData = await getShippingAppData({ instanceId: metadata.instanceId! });

    const currency = metadata.currency;

    // The SPI implementation: implement your own shipping rates.
    return {
      shippingRates: appData.shippingMethods.map(({ code, title, logistics, costs, unitOfMeasure }) => ({
        code,
        title,
        logistics,
        cost: {
          price: `${calculatePrice(request, costs, unitOfMeasure)}`,
          currency: currency!,
        },
      })),
    };
  },
});

export async function POST(request: Request) {
  console.info('Shipping rates::POST - called');

  const body = await request.text();

  const result = await wixAppClient.servicePlugins.process({
    url: request.url,
    body,
  });

  return Response.json(result);
}
