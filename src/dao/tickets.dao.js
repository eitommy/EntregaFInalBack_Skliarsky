import ticketModel from "./models/ticket.model.js";

export default class TicketsDAO {
  async create(ticketData) {
    return await ticketModel.create(ticketData);
  }

  async getById(id) {
    return await ticketModel.findById(id).populate("products.product");
  }
}
