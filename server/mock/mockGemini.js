// server/mock/mockGemini.js

class MockGemini {
  constructor() {
    this.mode = "offline";
    this.status = "connected";
  }

  async authenticate() {
    return {
      access_token: "mock-access-token",
      token_type: "Bearer",
      expires_in: 3600
    };
  }

  async generateResponse(question, context = {}) {
    const answer = this.generateAnswer(question, context);

    return {
      success: true,
      mode: "offline",
      provider: "Google Gemini Mock",
      response: answer
    };
  }

  generateAnswer(question, context) {
    const q = question.toLowerCase();

    const inventory = context.inventory || [];
    const orders = context.orders || [];
    const suppliers = context.suppliers || [];

    if (
      q.includes("low stock") ||
      q.includes("low-stock") ||
      q.includes("stock")
    ) {
      const lowStock = inventory.filter(
        item =>
          Number(item.quantity) <
          Number(item.minimum_stock) // Note: mapping current_stock to quantity based on DB schema
      );

      if (!lowStock.length) {
        return "No products are currently below their minimum stock level.";
      }

      return [
        "Inventory Analysis:",
        "",
        ...lowStock.map(
          item =>
            `• ${item.product_name || `Product ID ${item.product_id}`}: ${item.quantity} units available, minimum required ${item.minimum_stock}.`
        )
      ].join("\n");
    }

    if (
      q.includes("reorder") ||
      q.includes("restock")
    ) {
      const products = inventory
        .filter(
          item =>
            Number(item.quantity) <
            Number(item.minimum_stock)
        )
        .sort(
          (a, b) =>
            Number(a.quantity) -
            Number(b.quantity)
        );

      if (!products.length) {
        return "No products currently require reordering.";
      }

      const first = products[0];

      return [
        "Recommendation:",
        `Reorder Priority product: ${first.product_name || `Product ID ${first.product_id}`}`,
        "",
        "Reason:",
        `Current stock = ${first.quantity}`,
        `Minimum stock = ${first.minimum_stock}`
      ].join("\n");
    }

    if (
      q.includes("delayed") ||
      q.includes("late order")
    ) {
      const delayed = orders.filter(
        order =>
          String(order.status).toLowerCase() === "delayed"
      );

      if (!delayed.length) {
        return "There are currently no delayed orders.";
      }

      return [
        "Delayed Orders:",
        "",
        ...delayed.map(
          order =>
            `• Order ${order.id}: ${order.status}` // mapped order_id to id
        )
      ].join("\n");
    }

    if (
      q.includes("supplier")
    ) {
      return suppliers.length
        ? `There are ${suppliers.length} suppliers available in the business data.`
        : "No supplier data is currently available.";
    }

    return [
      "Offline Google Gemini Simulation",
      "",
      `Question: ${question}`,
      "",
      "I can currently analyze the supplied inventory, order, and supplier data.",
      "",
      "Try asking:",
      "• Which products are low in stock?",
      "• Which products should we reorder?",
      "• Which orders are delayed?",
      "• Give me a supplier summary."
    ].join("\n");
  }
}

module.exports = new MockGemini();
