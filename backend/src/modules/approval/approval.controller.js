// TODO: Implement approval controller

export const getPendingApprovals = async (req, res, next) => {
  try {
    res.json({ success: true, data: [] });
  } catch (error) {
    next(error);
  }
};

export const approveApproval = async (req, res, next) => {
  try {
    res.json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};

// TODO: Add more controller methods
