const Skill = require("./skill.model");

const getAll = async () => {
  return await Skill.find();
};

const getById = async (id) => {
  return await Skill.findById(id);
};

const create = async (data) => {
  return await Skill.create(data);
};

const update = async (id, data) => {
  return await Skill.findByIdAndUpdate(id, data, { new: true });
};

const remove = async (id) => {
  return await Skill.findByIdAndDelete(id);
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
