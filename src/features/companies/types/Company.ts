import type { Renderable } from "#/shared/types/Renderable";
import type { CompanyData } from "#/features/companies/types/company-api-response-types";

export class Company implements Renderable {
  uuid: string;
  name: string;

  constructor(company: CompanyData) {
    this.uuid = company.uuid;
    this.name = company.name;
  }

  renderOnList(): string {
    return this.name;
  }

  renderOnForm(): string {
    return this.name;
  }

  getUuid(): string {
    return this.uuid;
  }
}
