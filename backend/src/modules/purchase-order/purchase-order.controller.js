// TODO: Implement purchase order controller

export const listPurchaseOrders = async (req, res, next) => {
  try {
    res.json({ success: true, data: [] });
  } catch (error) {
    next(error);
  }
};

export const createPurchaseOrder = async (req, res, next) => {
  try {
    res.status(201).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};

// TODO: Add more controller methods
