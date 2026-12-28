import {num, constant, vari, add, subtract, multiply, divide,exponent, negate, func} from "../src/ast.js";
export const differentiationTests={
    "Constants and Basic Powers": [{
        name: "Integer constant",
        input: "5"
    },
    {
        name: "Pi constant",
        input: "pi"
    },
    {
        name: "Identity",
        input: "x"
    },
    {
        name: "Linear",
        input: "3x+2"
    },
    {
        name: "Square",
        input: "x^2"
    },
    {
        name: "Fifth power",
        input: "x^5"
    },
    {
        name: "Polynomial",
        input: "2x^3-5x^2+x-7"
    },
    {
        name: "Decimal coefficient",
        input: "0.5x^2"
    },
    {
        name: "Negative variable",
        input: "-x"
    },
    {
        name: "Negated square",
        input: "-x^2"
    },
    {
        name: "Zero power",
        input: "x^0"
    },
    {
        name: "First power",
        input: "x^1"
    },
    {
        name: "Negative power one",
        input: "x^-1"
    },
    {
        name: "Negative power two",
        input: "x^-2"
    },
    {
        name: "Fractional power",
        input: "x^(1/2)"
    },
    {
        name: "Constant e times x",
        input: "e*x"
    },
    {
        name: "Variable to the power pi",
        input: "x^pi"
    }],
    "Products and Quotients": [{
        name: "Product of x and sine",
        input: "x*sin(x)"
    },
    {
        name: "Product of square and cosine",
        input: "x^2*cos(x)"
    },
    {
        name: "Product of x with itself",
        input: "x*x"
    },
    {
        name: "Difference of squares",
        input: "(x+1)(x-1)"
    },
    {
        name: "Product of polynomials",
        input: "(x^2+1)(x^3-2)"
    },
    {
        name: "Triple product",
        input: "(x+1)(x+2)(x+3)"
    },
    {
        name: "Reciprocal",
        input: "1/x"
    },
    {
        name: "Constant over x",
        input: "2/x"
    },
    {
        name: "Simple quotient",
        input: "x/(x+1)"
    },
    {
        name: "Quotient of polynomials",
        input: "(x^2+1)/(x-3)"
    },
    {
        name: "Reciprocal of quadratic",
        input: "1/(x^2+1)"
    },
    {
        name: "Rational function",
        input: "x^2/(1+x^2)"
    },
    {
        name: "Sine over x",
        input: "sin(x)/x"
    },
    {
        name: "Division then implicit multiplication",
        input: "1/2x"
    }],
    "Chain Rule": [{
        name: "Sine of square",
        input: "sin(x^2)"
    },
    {
        name: "Cosine of linear",
        input: "cos(3x)"
    },
    {
        name: "Power of polynomial",
        input: "(x^2+1)^3"
    },
    {
        name: "Power of linear",
        input: "(2x+1)^5"
    },
    {
        name: "Square root of polynomial",
        input: "sqrt(x^2+1)"
    },
    {
        name: "Sine of cosine",
        input: "sin(cos(x))"
    },
    {
        name: "Triple nested sine",
        input: "sin(sin(sin(x)))"
    },
    {
        name: "Log of polynomial",
        input: "ln(x^2+1)"
    },
    {
        name: "Gaussian",
        input: "e^(-x^2)"
    },
    {
        name: "Power of sum with sine",
        input: "(sin(x)+2)^2"
    },
    {
        name: "Cosine cubed",
        input: "cos(x)^3"
    }],
    "Trig Functions": [{
        name: "Sine",
        input: "sin(x)"
    },
    {
        name: "Cosine",
        input: "cos(x)"
    },
    {
        name: "Tangent",
        input: "tan(x)"
    },
    {
        name: "Secant",
        input: "sec(x)"
    },
    {
        name: "Cosecant",
        input: "csc(x)"
    },
    {
        name: "Cotangent",
        input: "cot(x)"
    },
    {
        name: "Tangent squared",
        input: "tan(x)^2"
    },
    {
        name: "Sine times cosine",
        input: "sin(x)cos(x)"
    },
    {
        name: "Pythagorean identity",
        input: "sin(x)^2+cos(x)^2"
    },
    {
        name: "Secant times tangent",
        input: "sec(x)tan(x)"
    },
    {
        name: "Cotangent of double angle",
        input: "cot(2x)"
    }],
    "Inverse Trig Functions": [{
        name: "Inverse sine",
        input: "arcsin(x)"
    },
    {
        name: "Inverse cosine",
        input: "arccos(x)"
    },
    {
        name: "Inverse tangent",
        input: "arctan(x)"
    },
    {
        name: "Inverse tangent of square",
        input: "arctan(x^2)"
    },
    {
        name: "Inverse sine of half",
        input: "arcsin(x/2)"
    },
    {
        name: "Product with inverse tangent",
        input: "x*arctan(x)"
    }],
    "Logs and Exponentials": [{
        name: "Natural log",
        input: "ln(x)"
    },
    {
        name: "Base ten log",
        input: "log(x)"
    },
    {
        name: "Natural log of linear",
        input: "ln(2x)"
    },
    {
        name: "Base ten log of polynomial",
        input: "log(x^2+1)"
    },
    {
        name: "Natural log squared",
        input: "ln(x)^2"
    },
    {
        name: "Square root",
        input: "sqrt(x)"
    },
    {
        name: "Square root of linear",
        input: "sqrt(2x+1)"
    },
    {
        name: "e to the x",
        input: "e^x"
    },
    {
        name: "Two to the x",
        input: "2^x"
    },
    {
        name: "Pi to the x",
        input: "pi^x"
    },
    {
        name: "e to the 2x",
        input: "e^(2x)"
    },
    {
        name: "x times e to the x",
        input: "x*e^x"
    },
    {
        name: "Exponential times sine",
        input: "e^x*sin(x)"
    },
    {
        name: "Log of exponential",
        input: "ln(e^x)"
    },
    {
        name: "Exponential of log",
        input: "e^ln(x)"
    }],
    "Power Towers": [{
        name: "x to the x",
        input: "x^x"
    },
    {
        name: "x to the x plus two",
        input: "x^(x+2)"
    },
    {
        name: "x to the x times x",
        input: "x^x*x"
    },
    {
        name: "x to the reciprocal",
        input: "x^(1/x)"
    },
    {
        name: "Variable base and exponent with sum",
        input: "(sin(x)+2)^x"
    },
    {
        name: "Two to the square",
        input: "2^(x^2)"
    },
    {
        name: "x to the sine",
        input: "x^sin(x)"
    }],
    "Multiple Variables": [{
        name: "Product by x",
        input: "x*y",
        variable: "x"
    },
    {
        name: "Product by y",
        input: "x*y",
        variable: "y"
    },
    {
        name: "Mixed polynomial by x",
        input: "x^2*y+y^2",
        variable: "x"
    },
    {
        name: "Mixed polynomial by y",
        input: "x^2*y+y^2",
        variable: "y"
    },
    {
        name: "Sine of product by x",
        input: "sin(x*y)",
        variable: "x"
    },
    {
        name: "Sine of product by y",
        input: "sin(x*y)",
        variable: "y"
    },
    {
        name: "Variable power by x",
        input: "x^y",
        variable: "x"
    },
    {
        name: "Variable power by y",
        input: "x^y",
        variable: "y"
    },
    {
        name: "Quotient by x",
        input: "x/y",
        variable: "x"
    },
    {
        name: "Quotient by y",
        input: "x/y",
        variable: "y"
    },
    {
        name: "Log times root by x",
        input: "ln(x)*sqrt(y)",
        variable: "x",
        minPoints: 6
    },
    {
        name: "Log times root by y",
        input: "ln(x)*sqrt(y)",
        variable: "y",
        minPoints: 6
    },
    {
        name: "Expression without the variable",
        input: "y+1",
        variable: "x"
    },
    {
        name: "Exponential of product by y",
        input: "e^(x*y)",
        variable: "y"
    },
    {
        name: "General quadratic by x",
        input: "a*x^2+b*x+c",
        variable: "x"
    },
    {
        name: "General quadratic by a",
        input: "a*x^2+b*x+c",
        variable: "a"
    },
    {
        name: "Triple product by y",
        input: "x*y*z",
        variable: "y"
    }],
    "Simplification Regressions": [{
        name: "Subtracting x from itself",
        input: "x-x"
    },
    {
        name: "Adding x to itself",
        input: "x+x"
    },
    {
        name: "Collecting like terms",
        input: "3x+2x"
    },
    {
        name: "Folding constants in a sum",
        input: "x+2+3"
    },
    {
        name: "Constants in a product",
        input: "2*x*2"
    },
    {
        name: "Powers of the same base",
        input: "x^2*x^3"
    },
    {
        name: "Power times base",
        input: "x^2*x"
    },
    {
        name: "Base times power",
        input: "x*x^2"
    },
    {
        name: "Product with an expanded sum",
        input: "(x+x)*x"
    },
    {
        name: "Constant times reciprocal",
        input: "2*(1/x)"
    },
    {
        name: "Negated cosine",
        input: "-cos(x)"
    },
    {
        name: "Subtracting a constant",
        input: "x-3"
    },
    {
        name: "Subtracting a multiple by y",
        input: "x-2y",
        variable: "y"
    },
    {
        name: "Half plus half",
        input: "x/2+x/2"
    },
    {
        name: "Irrational constant coefficient",
        input: "x*2^-0.5"
    },
    {
        name: "Sine of zero",
        input: "sin(0)*x"
    },
    {
        name: "Log of e",
        input: "ln(e)*x"
    },
    {
        name: "Base times reciprocal",
        input: "x*(1/x)"
    },
    {
        name: "Exponentials with same base",
        input: "e^x*e^2"
    },
    {
        name: "Power times negative power",
        input: "x^2*x^-2"
    }],
    "Simplified Form": [{
        name: "Constant",
        input: "5",
        expectedoutput: num(0)
    },
    {
        name: "Linear coefficient",
        input: "2x",
        expectedoutput: num(2)
    },
    {
        name: "Linear plus constant",
        input: "3x+2",
        expectedoutput: num(3)
    },
    {
        name: "Square",
        input: "x^2",
        expectedoutput: multiply(num(2),vari("x"))
    },
    {
        name: "Cube",
        input: "x^3",
        expectedoutput: multiply(num(3),exponent(vari("x"),num(2)))
    },
    {
        name: "Like terms combine",
        input: "x+x",
        expectedoutput: num(2)
    },
    {
        name: "Constants fold",
        input: "x+2+3",
        expectedoutput: num(1)
    },
    {
        name: "Product with itself",
        input: "x*x",
        expectedoutput: multiply(num(2),vari("x"))
    },
    {
        name: "Sine",
        input: "sin(x)",
        expectedoutput: func("cos",vari("x"))
    },
    {
        name: "Cosine",
        input: "cos(x)",
        expectedoutput: multiply(num(-1),func("sin",vari("x")))
    },
    {
        name: "Double negation cancels",
        input: "-cos(x)",
        expectedoutput: func("sin",vari("x"))
    },
    {
        name: "Exponential",
        input: "e^x",
        expectedoutput: exponent(constant("e"),vari("x"))
    },
    {
        name: "Natural log",
        input: "ln(x)",
        expectedoutput: divide(num(1),vari("x"))
    },
    {
        name: "Reciprocal",
        input: "1/x",
        expectedoutput: divide(num(-1),exponent(vari("x"),num(2)))
    },
    {
        name: "Square root",
        input: "sqrt(x)",
        expectedoutput: divide(num(1),multiply(num(2),func("sqrt",vari("x"))))
    }],
    "Known Limitations": [{
        name: "Fractions with numeric numerators",
        input: "2/x+3/x",
        expectedoutput: divide(num(-5),exponent(vari("x"),num(2))),
        knownBug: "fractions with the same denominator do not combine"
    },
    {
        name: "Stacked fraction",
        input: "1/(1/x)",
        expectedoutput: num(1),
        knownBug: "no rule for dividing by a fraction"
    },
    {
        name: "Power over lower power",
        input: "x^3/x",
        expectedoutput: multiply(num(2),vari("x")),
        knownBug: "no cancelling of powers across a fraction"
    },
    {
        name: "Common factor in a quotient",
        input: "(x^2+x)/x",
        expectedoutput: num(1),
        knownBug: "no expansion or common factor cancelling in quotients"
    },
    {
        name: "Numeric fraction reduction",
        input: "3*(x/6)",
        expectedoutput: divide(num(1),num(2)),
        knownBug: "no gcd reduction of numeric fractions"
    },
    {
        name: "Commuted products combine",
        input: "x*y*w+y*x*w",
        variable: "w",
        expectedoutput: multiply(multiply(num(2),vari("x")),vari("y")),
        knownBug: "factors are not sorted into a canonical order"
    }]
}