import {
  createLabel,
  getAllLabels,
  getLabelById,
  updateLabelById,
  deleteLabel,
} from "../service/label.js";

const createLabelController = async (req, res) => {
  try {
    const { title, description } = req.body;
    const label = await createLabel({
      title,
      description,
    });
    res.status(200).json({
      status: 200,
      message: "label created",
      label,
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

const getAllLabelsController = async (req, res) => {
  try {
    const labels = await getAllLabels();

    res.status(200).json({
      status: 200,
      message: "labels fetched",
      labels,
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

const getLabelByIdController = async (req, res) => {
  try {
    const label = await getLabelById(req.params.id);

    if (!label) {
      return res.status(404).json({
        status: 404,
        message: "label not found",
      });
    }

    res.status(200).json({
      status: 200,
      message: "label fetched",
      label,
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

const updateLabelByIdController = async (req, res) => {
  try {
    const updatedLabel = await updateLabelById({
      id: req.params.id,
      description: req.body.description,
      title: req.body.title,
    });

    res.status(200).json({
      status: 200,
      message: "label updated",
      task: updatedLabel,
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

const deleteLabelController = async (req, res) => {
  try {
    await deleteLabel(req.params.id);

    res.status(200).json({
      status: 200,
      message: "Label deleted",
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

export {
  createLabelController,
  getAllLabelsController,
  getLabelByIdController,
  updateLabelByIdController,
  deleteLabelController,
};
