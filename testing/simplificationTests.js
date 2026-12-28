import {num, constant, vari, add, subtract, multiply, divide,exponent, negate, func} from "../src/ast.js";

const x=vari("x");
const y=vari("y");
const a=vari("a");
const b=vari("b");
const c=vari("c");
const d=vari("d");
export const simplificationTests ={
    "Simplify: Identities": [{
        name: "Zero plus x",
        stage: "simplify",
        input: add(num(0),x),
        expectedoutput: x
    },
    {
        name: "x plus zero",
        stage: "simplify",
        input: add(x,num(0)),
        expectedoutput: x
    },
    {
        name: "Numbers add",
        stage: "simplify",
        input: add(num(2),num(3)),
        expectedoutput: num(5)
    },
    {
        name: "Zero minus x",
        stage: "simplify",
        input: subtract(num(0),x),
        expectedoutput: multiply(num(-1),x)
    },
    {
        name: "x minus zero",
        stage: "simplify",
        input: subtract(x,num(0)),
        expectedoutput: x
    },
    {
        name: "x minus x",
        stage: "simplify",
        input: subtract(x,x),
        expectedoutput: num(0)
    },
    {
        name: "Numbers subtract",
        stage: "simplify",
        input: subtract(num(5),num(2)),
        expectedoutput: num(3)
    },
    {
        name: "Subtraction becomes addition of negative one",
        stage: "simplify",
        input: subtract(x,y),
        expectedoutput: add(x,multiply(num(-1),y))
    },
    {
        name: "One times x",
        stage: "simplify",
        input: multiply(num(1),x),
        expectedoutput: x
    },
    {
        name: "x times one",
        stage: "simplify",
        input: multiply(x,num(1)),
        expectedoutput: x
    },
    {
        name: "Zero times x",
        stage: "simplify",
        input: multiply(num(0),x),
        expectedoutput: num(0)
    },
    {
        name: "x times zero",
        stage: "simplify",
        input: multiply(x,num(0)),
        expectedoutput: num(0)
    },
    {
        name: "Numbers multiply",
        stage: "simplify",
        input: multiply(num(2),num(3)),
        expectedoutput: num(6)
    },
    {
        name: "x times negative one",
        stage: "simplify",
        input: multiply(x,num(-1)),
        expectedoutput: multiply(num(-1),x)
    },
    {
        name: "Negative one times x stays",
        stage: "simplify",
        input: multiply(num(-1),x),
        expectedoutput: multiply(num(-1),x)
    },
    {
        name: "x over one",
        stage: "simplify",
        input: divide(x,num(1)),
        expectedoutput: x
    },
    {
        name: "Zero over x",
        stage: "simplify",
        input: divide(num(0),x),
        expectedoutput: num(0)
    },
    {
        name: "x over x",
        stage: "simplify",
        input: divide(x,x),
        expectedoutput: num(1)
    },
    {
        name: "Exact division of numbers",
        stage: "simplify",
        input: divide(num(6),num(3)),
        expectedoutput: num(2)
    },
    {
        name: "Number over negative one",
        stage: "simplify",
        input: divide(num(4),num(-1)),
        expectedoutput: num(-4)
    },
    {
        name: "x over negative one",
        stage: "simplify",
        input: divide(x,num(-1)),
        expectedoutput: multiply(num(-1),x)
    },
    {
        name: "x to the first power",
        stage: "simplify",
        input: exponent(x,num(1)),
        expectedoutput: x
    },
    {
        name: "x to the zero power",
        stage: "simplify",
        input: exponent(x,num(0)),
        expectedoutput: num(1)
    },
    {
        name: "One to the x",
        stage: "simplify",
        input: exponent(num(1),x),
        expectedoutput: num(1)
    },
    {
        name: "Number to a number power",
        stage: "simplify",
        input: exponent(num(2),num(3)),
        expectedoutput: num(8)
    },
    {
        name: "Negated number",
        stage: "simplify",
        input: negate(num(3)),
        expectedoutput: num(-3)
    },
    {
        name: "Negated variable",
        stage: "simplify",
        input: negate(x),
        expectedoutput: multiply(num(-1),x)
    },
    {
        name: "Nested identities collapse",
        stage: "simplify",
        input: add(multiply(num(1),x),multiply(num(0),y)),
        expectedoutput: x
    },
    {
        name: "Constants fold through nesting",
        stage: "simplify",
        input: add(add(num(1),num(2)),x),
        expectedoutput: add(num(3),x)
    },
    {
        name: "Zero times a large expression",
        stage: "simplify",
        input: multiply(num(0),func("sin",add(x,y))),
        expectedoutput: num(0)
    }],
    "Simplify: Special Function Values": [{
        name: "Sine of zero",
        stage: "simplify",
        input: func("sin",num(0)),
        expectedoutput: num(0)
    },
    {
        name: "Cosine of zero",
        stage: "simplify",
        input: func("cos",num(0)),
        expectedoutput: num(1)
    },
    {
        name: "Tangent of zero",
        stage: "simplify",
        input: func("tan",num(0)),
        expectedoutput: num(0)
    },
    {
        name: "Secant of zero",
        stage: "simplify",
        input: func("sec",num(0)),
        expectedoutput: num(1)
    },
    {
        name: "Sine of pi",
        stage: "simplify",
        input: func("sin",constant("pi")),
        expectedoutput: num(0)
    },
    {
        name: "Cosine of pi",
        stage: "simplify",
        input: func("cos",constant("pi")),
        expectedoutput: num(-1)
    },
    {
        name: "Tangent of pi",
        stage: "simplify",
        input: func("tan",constant("pi")),
        expectedoutput: num(0)
    },
    {
        name: "Secant of pi",
        stage: "simplify",
        input: func("sec",constant("pi")),
        expectedoutput: num(-1)
    },
    {
        name: "Natural log of one",
        stage: "simplify",
        input: func("ln",num(1)),
        expectedoutput: num(0)
    },
    {
        name: "Natural log of e",
        stage: "simplify",
        input: func("ln",constant("e")),
        expectedoutput: num(1)
    },
    {
        name: "Base ten log of one",
        stage: "simplify",
        input: func("log",num(1)),
        expectedoutput: num(0)
    },
    {
        name: "Square root of a perfect square",
        stage: "simplify",
        input: func("sqrt",num(4)),
        expectedoutput: num(2)
    },
    {
        name: "Square root of zero",
        stage: "simplify",
        input: func("sqrt",num(0)),
        expectedoutput: num(0)
    },
    {
        name: "Square root of a non square stays exact",
        stage: "simplify",
        input: func("sqrt",num(2)),
        expectedoutput: func("sqrt",num(2))
    },
    {
        name: "Argument is simplified first",
        stage: "simplify",
        input: func("sin",add(num(0),x)),
        expectedoutput: func("sin",x)
    },
    {
        name: "Argument folds to a special value",
        stage: "simplify",
        input: func("cos",subtract(num(1),num(1))),
        expectedoutput: num(1)
    },
    {
        name: "Function without special values keeps a simplified argument",
        stage: "simplify",
        input: func("arctan",add(x,num(0))),
        expectedoutput: func("arctan",x)
    }],
    "Simplify: Fractions and Negative Powers": [{
        name: "Number times fraction",
        stage: "simplify",
        input: multiply(num(2),divide(num(1),x)),
        expectedoutput: divide(num(2),x)
    },
    {
        name: "Fraction times number",
        stage: "simplify",
        input: multiply(divide(num(1),x),num(2)),
        expectedoutput: divide(num(2),x)
    },
    {
        name: "Fraction times variable",
        stage: "simplify",
        input: multiply(divide(num(1),x),y),
        expectedoutput: divide(y,x)
    },
    {
        name: "Variable times fraction",
        stage: "simplify",
        input: multiply(y,divide(num(1),x)),
        expectedoutput: divide(y,x)
    },
    {
        name: "Fraction times fraction",
        stage: "simplify",
        input: multiply(divide(a,b),divide(c,d)),
        expectedoutput: divide(multiply(a,c),multiply(b,d))
    },
    {
        name: "Negative power two",
        stage: "simplify",
        input: exponent(x,num(-2)),
        expectedoutput: divide(num(1),exponent(x,num(2)))
    },
    {
        name: "Negative power written with negate",
        stage: "simplify",
        input: exponent(x,negate(num(2))),
        expectedoutput: divide(num(1),exponent(x,num(2)))
    },
    {
        name: "Negative integer power of a number",
        stage: "simplify",
        input: exponent(num(2),num(-2)),
        expectedoutput: divide(num(1),num(4))
    },
    {
        name: "Negative one power of a number",
        stage: "simplify",
        input: exponent(num(2),num(-1)),
        expectedoutput: divide(num(1),num(2))
    },
    {
        name: "Fractional power of a number stays exact",
        stage: "simplify",
        input: exponent(num(2),num(0.5)),
        expectedoutput: exponent(num(2),num(0.5))
    },
    {
        name: "Inexact division stays a fraction",
        stage: "simplify",
        input: divide(num(1),num(2)),
        expectedoutput: divide(num(1),num(2))
    }],
    "Collect Terms: Sums": [{
        name: "Same variable twice",
        stage: "collectTerms",
        input: add(x,x),
        expectedoutput: multiply(num(2),x)
    },
    {
        name: "Coefficients add",
        stage: "collectTerms",
        input: add(multiply(num(3),x),multiply(num(2),x)),
        expectedoutput: multiply(num(5),x)
    },
    {
        name: "Constants combine",
        stage: "collectTerms",
        input: add(add(x,num(2)),num(3)),
        expectedoutput: add(x,num(5))
    },
    {
        name: "Nothing to collect",
        stage: "collectTerms",
        input: add(x,y),
        expectedoutput: add(x,y)
    },
    {
        name: "Terms cancel",
        stage: "collectTerms",
        input: add(multiply(num(2),x),multiply(num(-2),x)),
        expectedoutput: num(0)
    },
    {
        name: "Negative one term cancels",
        stage: "collectTerms",
        input: add(x,multiply(num(-1),x)),
        expectedoutput: num(0)
    },
    {
        name: "Constant moves last",
        stage: "collectTerms",
        input: add(num(2),x),
        expectedoutput: add(x,num(2))
    },
    {
        name: "Constant symbol is kept",
        stage: "collectTerms",
        input: add(x,constant("pi")),
        expectedoutput: add(x,constant("pi"))
    },
    {
        name: "Function terms combine",
        stage: "collectTerms",
        input: add(func("sin",x),func("sin",x)),
        expectedoutput: multiply(num(2),func("sin",x))
    },
    {
        name: "Fraction terms combine",
        stage: "collectTerms",
        input: add(divide(num(1),x),divide(num(1),x)),
        expectedoutput: multiply(num(2),divide(num(1),x))
    },
    {
        name: "Mixed terms",
        stage: "collectTerms",
        input: add(add(multiply(num(2),x),y),multiply(num(3),x)),
        expectedoutput: add(multiply(num(5),x),y)
    },
    {
        name: "Powers as terms combine",
        stage: "collectTerms",
        input: add(exponent(x,num(2)),exponent(x,num(2))),
        expectedoutput: multiply(num(2),exponent(x,num(2)))
    },
    {
        name: "Coefficient on a three factor product",
        stage: "collectTerms",
        input: add(multiply(multiply(num(2),x),y),multiply(multiply(num(3),x),y)),
        expectedoutput: multiply(multiply(num(5),x),y)
    }],
    "Collect Terms: Products": [{
        name: "Variable times itself",
        stage: "collectTerms",
        input: multiply(x,x),
        expectedoutput: exponent(x,num(2))
    },
    {
        name: "Repeated factor inside a longer product",
        stage: "collectTerms",
        input: multiply(multiply(x,y),x),
        expectedoutput: multiply(exponent(x,num(2)),y)
    },
    {
        name: "Powers of the same base",
        stage: "collectTerms",
        input: multiply(exponent(x,num(2)),exponent(x,num(3))),
        expectedoutput: exponent(x,num(5))
    },
    {
        name: "Power times base",
        stage: "collectTerms",
        input: multiply(exponent(x,num(2)),x),
        expectedoutput: exponent(x,num(3))
    },
    {
        name: "Base times power",
        stage: "collectTerms",
        input: multiply(x,exponent(x,num(2))),
        expectedoutput: exponent(x,num(3))
    },
    {
        name: "Symbolic exponent times base",
        stage: "collectTerms",
        input: multiply(exponent(x,x),x),
        expectedoutput: exponent(x,add(x,num(1)))
    },
    {
        name: "Base times symbolic exponent",
        stage: "collectTerms",
        input: multiply(x,exponent(x,x)),
        expectedoutput: exponent(x,add(x,num(1)))
    },
    {
        name: "Two symbolic exponents",
        stage: "collectTerms",
        input: multiply(exponent(x,x),exponent(x,num(2))),
        expectedoutput: exponent(x,add(x,num(2)))
    },
    {
        name: "Numbers multiply into one coefficient",
        stage: "collectTerms",
        input: multiply(multiply(num(2),x),num(3)),
        expectedoutput: multiply(num(6),x)
    },
    {
        name: "Coefficient moves to the front",
        stage: "collectTerms",
        input: multiply(multiply(num(2),x),num(2)),
        expectedoutput: multiply(num(4),x)
    },
    {
        name: "Sum factor repeated",
        stage: "collectTerms",
        input: multiply(add(x,num(1)),add(x,num(1))),
        expectedoutput: exponent(add(x,num(1)),num(2))
    },
    {
        name: "Different variables stay separate",
        stage: "collectTerms",
        input: multiply(x,y),
        expectedoutput: multiply(x,y)
    },
    {
        name: "Different bases stay separate",
        stage: "collectTerms",
        input: multiply(exponent(x,num(2)),exponent(y,num(2))),
        expectedoutput: multiply(exponent(x,num(2)),exponent(y,num(2)))
    },
    {
        name: "Two negative ones cancel",
        stage: "collectTerms",
        input: multiply(num(-1),multiply(num(-1),func("sin",x))),
        expectedoutput: func("sin",x)
    },
    {
        name: "Zero coefficient wipes the product",
        stage: "collectTerms",
        input: multiply(multiply(num(0),x),y),
        expectedoutput: num(0)
    },
    {
        name: "Powers cancel to one",
        stage: "collectTerms",
        input: multiply(exponent(x,num(2)),exponent(x,num(-2))),
        expectedoutput: num(1)
    },
    {
        name: "Powers combine to the base",
        stage: "collectTerms",
        input: multiply(exponent(x,num(3)),exponent(x,num(-2))),
        expectedoutput: x
    },
    {
        name: "Number base stays apart from the coefficient",
        stage: "collectTerms",
        input: multiply(num(2),exponent(num(2),x)),
        expectedoutput: multiply(num(2),exponent(num(2),x))
    },
    {
        name: "Constant e times a power of e",
        stage: "collectTerms",
        input: multiply(constant("e"),exponent(constant("e"),x)),
        expectedoutput: exponent(constant("e"),add(x,num(1)))
    }],
    "Collect Terms: Recursion into Children": [{
        name: "Sum inside a numerator",
        stage: "collectTerms",
        input: divide(add(x,x),y),
        expectedoutput: divide(multiply(num(2),x),y)
    },
    {
        name: "Sum inside a denominator",
        stage: "collectTerms",
        input: divide(y,add(x,x)),
        expectedoutput: divide(y,multiply(num(2),x))
    },
    {
        name: "Sum inside a base",
        stage: "collectTerms",
        input: exponent(add(x,x),num(2)),
        expectedoutput: exponent(multiply(num(2),x),num(2))
    },
    {
        name: "Sum inside an exponent",
        stage: "collectTerms",
        input: exponent(y,add(x,x)),
        expectedoutput: exponent(y,multiply(num(2),x))
    },
    {
        name: "Sum inside a function",
        stage: "collectTerms",
        input: func("sin",add(x,x)),
        expectedoutput: func("sin",multiply(num(2),x))
    },
    {
        name: "Both sides of a fraction are collected independently",
        stage: "collectTerms",
        input: divide(add(x,x),add(y,y)),
        expectedoutput: divide(multiply(num(2),x),multiply(num(2),y))
    }],
    "Full Pipeline: Multi-Pass Cases": [{
        name: "Double negation",
        stage: "full",
        input: negate(negate(x)),
        expectedoutput: x
    },
    {
        name: "Negated cosine derivative shape",
        stage: "full",
        input: negate(multiply(negate(func("sin",x)),num(1))),
        expectedoutput: func("sin",x)
    },
    {
        name: "Subtracting a constant",
        stage: "full",
        input: subtract(x,num(3)),
        expectedoutput: add(x,num(-3))
    },
    {
        name: "Subtracting a multiple",
        stage: "full",
        input: subtract(x,multiply(num(2),y)),
        expectedoutput: add(x,multiply(num(-2),y))
    },
    {
        name: "Subtracting a negative",
        stage: "full",
        input: subtract(x,negate(y)),
        expectedoutput: add(x,y)
    },
    {
        name: "Constants fold across nested sums",
        stage: "full",
        input: add(add(x,num(2)),num(3)),
        expectedoutput: add(x,num(5))
    },
    {
        name: "Coefficient moves to the front",
        stage: "full",
        input: multiply(x,num(2)),
        expectedoutput: multiply(num(2),x)
    },
    {
        name: "Coefficient merges across a collected sum",
        stage: "full",
        input: multiply(num(2),add(x,x)),
        expectedoutput: multiply(num(4),x)
    },
    {
        name: "Reciprocal power",
        stage: "full",
        input: exponent(x,num(-1)),
        expectedoutput: divide(num(1),x)
    },
    {
        name: "Equal products cancel",
        stage: "full",
        input: add(multiply(x,y),multiply(num(-1),multiply(x,y))),
        expectedoutput: num(0)
    },
    {
        name: "Nested negative ones",
        stage: "full",
        input: multiply(num(-1),multiply(num(-1),func("sin",x))),
        expectedoutput: func("sin",x)
    },
    {
        name: "Like terms with coefficients",
        stage: "full",
        input: add(multiply(num(3),x),multiply(num(2),x)),
        expectedoutput: multiply(num(5),x)
    },
    {
        name: "Coefficient on a three factor product settles after the loop",
        stage: "full",
        input: add(multiply(multiply(num(2),x),y),multiply(multiply(num(3),x),y)),
        expectedoutput: multiply(multiply(num(5),x),y)
    },
    {
        name: "Derivative of x squared as derive builds it",
        stage: "full",
        input: multiply(multiply(num(2),exponent(x,subtract(num(2),num(1)))),num(1)),
        expectedoutput: multiply(num(2),x)
    },
    {
        name: "Derivative of one over x as derive builds it",
        stage: "full",
        input: negate(divide(multiply(num(1),num(1)),exponent(x,num(2)))),
        expectedoutput: divide(num(-1),exponent(x,num(2)))
    },
    {
        name: "Derivative of x times x as derive builds it",
        stage: "full",
        input: add(multiply(num(1),x),multiply(num(1),x)),
        expectedoutput: multiply(num(2),x)
    },
    {
        name: "Derivative of e to the x as derive builds it",
        stage: "full",
        input: multiply(multiply(func("ln",constant("e")),exponent(constant("e"),x)),num(1)),
        expectedoutput: exponent(constant("e"),x)
    }],
    "Known Limitations": [{
        name: "Numeric fraction is not reduced",
        stage: "simplify",
        input: divide(num(3),num(6)),
        expectedoutput: divide(num(1),num(2)),
        knownBug: "no gcd reduction of numeric fractions"
    },
    {
        name: "Number times fraction is not reduced",
        stage: "full",
        input: multiply(num(3),divide(x,num(6))),
        expectedoutput: divide(x,num(2)),
        knownBug: "no gcd reduction of numeric fractions"
    },
    {
        name: "Negative one power leaves a power of one",
        stage: "simplify",
        input: exponent(x,num(-1)),
        expectedoutput: divide(num(1),x),
        knownBug: "the rewritten node is not simplified again, so one call gives 1/x^1"
    },
    {
        name: "Same denominators do not combine",
        stage: "full",
        input: add(divide(num(2),x),divide(num(3),x)),
        expectedoutput: divide(num(5),x),
        knownBug: "fractions with the same denominator do not combine"
    },
    {
        name: "Commuted products do not combine",
        stage: "full",
        input: add(multiply(x,y),multiply(y,x)),
        expectedoutput: multiply(multiply(num(2),x),y),
        knownBug: "factors are not sorted into a canonical order"
    },
    {
        name: "Fraction of a fraction",
        stage: "full",
        input: divide(num(1),divide(num(1),x)),
        expectedoutput: x,
        knownBug: "no rule for dividing by a fraction"
    },
    {
        name: "Fraction divided by a variable",
        stage: "full",
        input: divide(divide(num(1),x),y),
        expectedoutput: divide(num(1),multiply(x,y)),
        knownBug: "no rule for a fraction in a numerator"
    },
    {
        name: "Fraction divided by a fraction",
        stage: "full",
        input: divide(divide(a,b),divide(c,d)),
        expectedoutput: divide(multiply(a,d),multiply(b,c)),
        knownBug: "no rule for a fraction in a numerator"
    },
    {
        name: "Numeric factor over matching number",
        stage: "full",
        input: divide(multiply(num(2),x),num(2)),
        expectedoutput: x,
        knownBug: "no cancelling of numeric factors across a fraction"
    },
    {
        name: "Half plus half of x",
        stage: "full",
        input: add(divide(x,num(2)),divide(x,num(2))),
        expectedoutput: x,
        knownBug: "no cancelling of numeric factors across a fraction"
    },
    {
        name: "Power over base",
        stage: "full",
        input: divide(exponent(x,num(3)),x),
        expectedoutput: exponent(x,num(2)),
        knownBug: "no cancelling of powers across a fraction"
    },
    {
        name: "Common factor in a quotient",
        stage: "full",
        input: divide(add(exponent(x,num(2)),x),x),
        expectedoutput: add(x,num(1)),
        knownBug: "no common factor cancelling in quotients"
    },
    {
        name: "Log of an exponential",
        stage: "simplify",
        input: func("ln",exponent(constant("e"),x)),
        expectedoutput: x,
        knownBug: "no inverse function rules"
    },
    {
        name: "Exponential of a log",
        stage: "simplify",
        input: exponent(constant("e"),func("ln",x)),
        expectedoutput: x,
        knownBug: "no inverse function rules"
    },
    {
        name: "Inverse sine of zero",
        stage: "simplify",
        input: func("arcsin",num(0)),
        expectedoutput: num(0),
        knownBug: "special values only exist for sin, cos, tan, sec, ln, log and sqrt"
    },
    {
        name: "Inverse tangent of zero",
        stage: "simplify",
        input: func("arctan",num(0)),
        expectedoutput: num(0),
        knownBug: "special values only exist for sin, cos, tan, sec, ln, log and sqrt"
    },
    {
        name: "Pythagorean identity",
        stage: "full",
        input: add(exponent(func("sin",x),num(2)),exponent(func("cos",x),num(2))),
        expectedoutput: num(1),
        knownBug: "no trig identities"
    }]
}