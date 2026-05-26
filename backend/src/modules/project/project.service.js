const Project = require("./project.model");

const getAll = async () => {
  return await Project.find();
};

const getById = async (id) => {
  return await Project.findById(id);
};

const create = async (data) => {
  return await Project.create(data);
};

const update = async (id, data) => {
  return await Project.findByIdAndUpdate(id, data, { new: true });
};

const remove = async (id) => {
  return await Project.findByIdAndDelete(id);
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
