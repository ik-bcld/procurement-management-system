// TODO: Implement requisition controller

export const listRequisitions = async (req, res, next) => {
  try {
    res.json({ success: true, data: [] });
  } catch (error) {
    next(error);
  }
};

export const createRequisition = async (req, res, next) => {
  try {
    res.status(201).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};

// TODO: Add more controller methods
