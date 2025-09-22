import { Controller, Post, Body } from '@nestjs/common';
import { AppService }  from "./app.service";
import { DatabaseService } from "./database/database.service";
import type { FormResultA, FormResultB, FormError, FormResult } from "./form.interface";
import * as crypto from "crypto";

@Controller("form")
export class FormController {
  @Post("/a")
  getFormA(@Body() result: FormResultA): FormResult | FormError {
    const db = new DatabaseService();
    if(Object.values(result).every(value => !!value)) {
      db.addFieldA(result.name, result.email, result.inn, result.phone);
      console.log(db.getFields())
      return {
        requestId: crypto.randomBytes(8).toString('hex'),
        classifier: "Form_A"
      }
    } else {
      return {
        error: "Не все поля заполнены"
      }
    }
  }

  @Post("/b")
  getFormB(@Body() result: FormResultB): FormResult | FormError {
    if(Object.values(result).every(value => value)) {
      const db = new DatabaseService();
      db.addFieldB(result.name, result.surname, result.last_name, result.dob, result.login, result.email);
      console.log(db.getFields())
      return {
        requestId: crypto.randomBytes(8).toString('hex'),
        classifier: "Form_B"
      }
    } else {
      return {
        error: "Не все поля заполнены"
      }
    }
  }
}
