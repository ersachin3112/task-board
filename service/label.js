import { Label } from "../model/index.js";
import HttpError from "../middleware/httpError.js";

const createLabel = async ({ title, description }) => {
  try {
    const label = await Label.create({
      title: title.trim(),
      description: description.trim(),
    });
    return label;
  } catch (err) {
    throw new HttpError(503, "LABEL_CREATION_FAILED", err.message);
  }
};

const getAllLabels = async () => {
  try {
    const labels = await Label.findAll();
    return labels;
  } catch (err) {
    throw new HttpError(503, "LABELS_FETCHING_FAILED", err.message);
  }
};

const getLabelById = async (id) => {
  try {
    if (!id) {
      throw new HttpError(400, "INVALID_LABEL_ID", "LABEL ID is required");
    }
    const label = await Label.findByPk(id);
    if (!label) {
      throw new HttpError(404, "LABEL_NOT_FOUND", "Label not found");
    }
    return label;
  } catch (err) {
    throw new HttpError(503, "LABEL_FETCHING_FAILED", err.message);
  }
};

const updateLabelById = async ({ id, description, title }) => {
  try {
    if (!id) {
      throw new HttpError(400, "INVALID_LABEL_ID", "Label ID is required");
    }

    const label = await Label.findByPk(id);

    if (!label) {
      throw new HttpError(404, "LABEL_NOT_FOUND", "Label not found");
    }

    const updatedLabel = await label.update({
      title,
      description,
    });

    return updatedLabel;
  } catch (err) {
    throw new HttpError(503, "LABEL_UPDATION_FAILED", err.message);
  }
};

const deleteLabel = async (id) => {
  try {
    if (!id) {
      throw new HttpError(400, "INVALID_LABEL_ID", "Label ID is required");
    }

    const label = await Label.findByPk(id);

    if (!label) {
      throw new HttpError(404, "LABEL_NOT_FOUND", "Label not found");
    }

    await label.destroy();

    return label;
  } catch (err) {
    throw new HttpError(503, "LABEL_DELETION_FAILED", err.message);
  }
};

export {
  createLabel,
  getAllLabels,
  getLabelById,
  updateLabelById,
  deleteLabel,
};
