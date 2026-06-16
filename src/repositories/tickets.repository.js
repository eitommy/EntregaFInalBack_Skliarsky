export default class TicketsRepository {
  constructor(dao) {
    this.dao = dao;
  }

  async createTicket(ticketData) {
    return await this.dao.create(ticketData);
  }

  async getTicketById(id) {
    return await this.dao.getById(id);
  }
}
