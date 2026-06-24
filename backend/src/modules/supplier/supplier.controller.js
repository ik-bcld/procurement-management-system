// TODO: Implement supplier controller
// Controllers handle request/response and call service layer

export const listSuppliers = async (req, res, next) => {
  try {
    // Call service, return response
    res.json({ success: true, data: [] });
  } catch (error) {
    next(error);
  }
};

export const createSupplier = async (req, res, next) => {
  try {
    res.status(201).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};

// TODO: Add more controller methods
