import { Calculator } from './calculator';

describe('Test of Calculator', () => {

  let calculator: Calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe('Test for Multiply', () => {
    it('should return nine', () => {
      const numberA = 1;
      const numberB = 9;

      const result = calculator.multiply(numberA, numberB);

      expect(result).toEqual(9);
    });
  });

  describe('Test for Divide', () => {
    it('divide for a number', () => {
      expect(calculator.divide(6, 3)).toEqual(2);
      expect(calculator.divide(5, 2)).toEqual(2.5);
    });

    it('divide for zero', () => {
      expect(calculator.divide(6, 0)).toBeNull();
      expect(calculator.divide(5, 0)).toBeNull();
      expect(calculator.divide(985471125559952588855679413, 0)).toBeNull();
    });
  });

  describe('Matchers of Jasmine', () => {
    it('test for matchers', () => {
      let name = 'Jennifer';
      let name2;

      expect(name).toBeDefined();
      expect(name2).toBeUndefined();

      expect(1 + 2 === 3).toBeTruthy();
      expect(1 + 1 === 3).toBeFalsy();

      expect(5).toBeLessThan(48);
      expect(20).toBeGreaterThan(3);

      expect('Testing Jasmine').toMatch(/test/i);

      expect(['avion', 'auto', 'moto']).toContain('auto');
    });
  });

});
