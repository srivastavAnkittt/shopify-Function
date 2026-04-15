const NO_CHANGES = { operations: [] };

export function cartTransformRun(input) {
  const operations = [];

  for (const line of input.cart.lines) {
    if (line.merchandise?.__typename !== "ProductVariant") continue;

    const components = line.merchandise.component_reference?.jsonValue;
    if (!components?.length) continue;


    operations.push({
      lineExpand: {
        cartLineId: line.id,
        expandedCartItems: components.map((id, index) => ({
          merchandiseId: id,
          quantity: line.quantity,
        })),
      },
    });
  }

  return operations.length ? { operations } : NO_CHANGES;
}