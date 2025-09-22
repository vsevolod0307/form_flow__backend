import { Test, TestingModule } from '@nestjs/testing';
import { FormController } from './app.controller';
import { AppService } from './app.service';

describe('FormController', () => {
  let FormController: FormController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [FormController],
      providers: [AppService],
    }).compile();

    FormController = app.get<FormController>(FormController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(FormController.getFormA()).toBe('Hello World!');
    });
  });
});
