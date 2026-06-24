// TODO: Implement inventory controller

export const listGoodsReceipts = async (req, res, next) => {
  try {
    res.json({ success: true, data: [] });
  } catch (error) {
    next(error);
  }
};

export const createGoodsReceipt = async (req, res, next) => {
  try {
    res.status(201).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};

// TODO: Add more controller methods
