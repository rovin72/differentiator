import {num, constant, vari, add, subtract, multiply, divide, exponent, negate, func} from "../src/ast.js";
export const parserTests ={
    "Basic Parsing":[{
        name: "Single number",
        input: "5",
        expectedoutput:num(5)
    },
    {
        name: "Decimal number",
        input: "1.32",
        expectedoutput:num(1.32)
    },
    {
        name: "Single var",
        input: "x",
        expectedoutput:vari("x")
    },
    {
        name: "Pi constant",
        input: "pi",
        expectedoutput:constant("pi")
    },
    {
        name: "e constant",
        input: "e",
        expectedoutput:constant("e")
    }],
    "Arithmetic Parsing": [{
        name: "Addition", 
        input: "x+y",
        expectedoutput: add(vari("x"),vari("y"))
    },
    {
        name: "Subtraction", 
        input: "x-y",
        expectedoutput: subtract(vari("x"),vari("y"))
    },
    {
        name: "Multiplication", 
        input: "x*y",
        expectedoutput: multiply(vari("x"),vari("y"))
    },
    {
        name: "Division", 
        input: "x/y",
        expectedoutput: divide(vari("x"),vari("y"))
    },
    {
        name: "Exponentiation", 
        input: "x^y",
        expectedoutput: exponent(vari("x"),vari("y"))
    },
    {
        name: "Negative number", 
        input: "-5",
        expectedoutput: negate(num(5))
    },
    {
        name: "Negative variable", 
        input: "-x",
        expectedoutput: negate(vari("x"))
    }],
    "Operator Precedence": [{
        name: "Multiplication before addition", 
        input: "x+y*z",
        expectedoutput: add(vari("x"),multiply(vari("y"),vari("z")))
    },
    {
        name: "Division before subtraction", 
        input: "x-y/z",
        expectedoutput: subtract(vari("x"),divide(vari("y"),vari("z")))
    },
    {
        name: "Parentheses", 
        input: "(x-y)*z",
        expectedoutput: multiply(subtract(vari("x"),vari("y")),vari("z"))
    },
    {
        name: "Nested parentheses", 
        input: "((x+y))",
        expectedoutput: add(vari("x"),vari("y"))
    },
    {
        name: "Subtraction Associativity", 
        input: "x-y-z",
        expectedoutput: subtract(subtract(vari("x"),vari("y")),vari("z"))
    },
    {
        name: "Division Associativity", 
        input: "x/y/z",
        expectedoutput: divide(divide(vari("x"),vari("y")),vari("z"))
    },
    {
        name: "Exponentiation Associativity", 
        input: "x^y^z",
        expectedoutput: exponent(vari("x"),exponent(vari("y"),vari("z")))
    }],
    "Implicit Multiplication": [{
        name: "Variable and number", 
        input: "2x",
        expectedoutput: multiply(num(2),vari("x"))
    },
    {
        name: "Number and variable",
        input: "x2",
        expectedoutput: multiply(vari("x"),num(2))
    },
    {
        name: "variable and variable",
        input: "xy",
        expectedoutput: multiply(vari("x"),vari("y"))
    },
    {
        name: "Number and parentheses",
        input: "2(x+1)",
        expectedoutput: multiply(num(2),add(vari("x"),num(1)))
    },
    {
        name: "Adjacent parentheses",
        input: "(x+1)(x-1)",
        expectedoutput: multiply(add(vari("x"),num(1)),subtract(vari("x"),num(1)))
    },
    {
        name: "Variable and Parentheses",
        input: "x(y+1)",
        expectedoutput: multiply(vari("x"),add(vari("y"),num(1)))
    },
    {
        name: "Multiple Factors",
        input: "2xy",
        expectedoutput: multiply(multiply(num(2),vari("x")),vari("y"))
    },
    {
        name: "Implicit and explicit",
        input: "2x*3y",
        expectedoutput: multiply(multiply(multiply(num(2),vari("x")),num(3)),vari("y"))
    },
    {
        name: "Number and pi",
        input: "2pi",
        expectedoutput: multiply(num(2),constant("pi"))
    },
    {
        name: "Pi and number",
        input: "pi2",
        expectedoutput: multiply(constant("pi"),num(2))
    },
    {
        name: "Number and e",
        input: "2e",
        expectedoutput: multiply(num(2),constant("e"))
    },
    {
        name: "Pi and variable",
        input: "pix",
        expectedoutput: multiply(constant("pi"),vari("x"))
    },
    {
        name: "Variable and e",
        input: "xe",
        expectedoutput: multiply(vari("x"),constant("e"))
    },
    {
        name: "Pi and e",
        input: "pie",
        expectedoutput: multiply(constant("pi"),constant("e"))
    },
    {
        name: "e is a constant, never a variable",
        input: "ex",
        expectedoutput: multiply(constant("e"),vari("x"))
    },
    {
        name: "Variable and function",
        input: "xsin(x)",
        expectedoutput: multiply(vari("x"),func("sin",vari("x")))
    },
    {
        name: "Function and variable",
        input: "sin(x)x",
        expectedoutput: multiply(func("sin",vari("x")),vari("x"))
    },
    {
        name: "Two functions",
        input: "sin(x)cos(x)",
        expectedoutput: multiply(func("sin",vari("x")),func("cos",vari("x")))
    },
    {
        name: "Coefficient and two functions",
        input: "2sin(x)cos(x)",
        expectedoutput: multiply(multiply(num(2),func("sin",vari("x"))),func("cos",vari("x")))
    },
    {
        name: "Adjacent parenthesized variables",
        input: "(x)(y)",
        expectedoutput: multiply(vari("x"),vari("y"))
    },
    {
        name: "Adjacent parenthesized numbers",
        input: "(2)(3)",
        expectedoutput: multiply(num(2),num(3))
    },
    {
        name: "Number, variable, number",
        input: "2x3",
        expectedoutput: multiply(multiply(num(2),vari("x")),num(3))
    },
    {
        name: "Three variables",
        input: "xyz",
        expectedoutput: multiply(multiply(vari("x"),vari("y")),vari("z"))
    }],
    "Function Parsing": [{
        name: "Sine function",
        input: "sin(x)",
        expectedoutput: func("sin",vari("x"))
    },
    {
        name: "Cosine function",
        input: "cos(x)",
        expectedoutput: func("cos",vari("x"))
    },
    {
        name: "Tangent function",
        input: "tan(x)",
        expectedoutput: func("tan",vari("x"))
    },
    {
        name: "Logarithm function",
        input: "log(x)",
        expectedoutput: func("log",vari("x"))
    },
    {
        name: "Natural Logarithm function",
        input: "ln(x)",
        expectedoutput: func("ln",vari("x"))
    },
    {
        name: "Square Root function",
        input: "sqrt(x)",
        expectedoutput: func("sqrt",vari("x"))
    },
    {
        name: "Inverse Sine function",
        input: "arcsin(x)",
        expectedoutput: func("arcsin",vari("x"))
    },
    {
        name: "Inverse Cosine function",   
        input: "arccos(x)",
        expectedoutput: func("arccos",vari("x"))
    },
    {
        name: "Inverse Tangent function",
        input: "arctan(x)",
        expectedoutput: func("arctan",vari("x"))
    },
    {
        name: "Nested Functions",
        input: "sin(cos(x))",
        expectedoutput: func("sin",func("cos",vari("x")))
    },
    {
        name: "Functions of an expression",
        input: "sin(x+y)",
        expectedoutput: func("sin",add(vari("x"),vari("y")))
    },
    {
        name: "Function with implicit multiplication",
        input: "2sin(x)",
        expectedoutput: multiply(num(2),func("sin",vari("x")))
    },
{
        name: "Secant function",
        input: "sec(x)",
        expectedoutput: func("sec",vari("x"))
    },
    {
        name: "Cosecant function",
        input: "csc(x)",
        expectedoutput: func("csc",vari("x"))
    },
    {
        name: "Cotangent function",
        input: "cot(x)",
        expectedoutput: func("cot",vari("x"))
    },
    {
        name: "Negated argument",
        input: "sin(-x)",
        expectedoutput: func("sin",negate(vari("x")))
    },
    {
        name: "Negated function",
        input: "-sin(x)",
        expectedoutput: negate(func("sin",vari("x")))
    },
    {
        name: "Function squared",
        input: "sin(x)^2",
        expectedoutput: exponent(func("sin",vari("x")),num(2))
    },
    {
        name: "Inverse function squared",
        input: "arcsin(x)^2",
        expectedoutput: exponent(func("arcsin",vari("x")),num(2))
    },
    {
        name: "Function followed by parentheses",
        input: "sin(x)(x)",
        expectedoutput: multiply(func("sin",vari("x")),vari("x"))
    },
    {
        name: "Nested natural logs",
        input: "ln(ln(x))",
        expectedoutput: func("ln",func("ln",vari("x")))
    },
    {
        name: "Product of square roots",
        input: "sqrt(x)sqrt(x)",
        expectedoutput: multiply(func("sqrt",vari("x")),func("sqrt",vari("x")))
    }],
    "Additional Tests": [{
        name: "Polynomial with implicit multiplication",
        input: "2x^2+3x+1",
        expectedoutput: add(add(multiply(num(2),exponent(vari("x"),num(2))),multiply(num(3),vari("x"))),num(1))
    },
    {
        name: "Rational function with implicit multiplication",
        input: "2(x^2+1)/(x-1)",
        expectedoutput: divide(multiply(num(2),add(exponent(vari("x"),num(2)),num(1))),subtract(vari("x"),num(1)))
    },
    {
        name: "Nested exponents",
        input: "x^(y^z+1)",
        expectedoutput: exponent(vari("x"),add(exponent(vari("y"),vari("z")),num(1)))
    },
    {
        name: "Trig expression",
        input: "sin(x)^2+cos(y)^2",
        expectedoutput: add(exponent(func("sin",vari("x")),num(2)),exponent(func("cos",vari("y")),num(2)))
    },
    {
        name: "Multiple Variables and Functions",
        input: "sin(cos(x)) + tan(y) - log(z)",
        expectedoutput: subtract(add(func("sin",func("cos",vari("x"))),func("tan",vari("y"))),func("log",vari("z")))
    },
    {
        name: "Negative Exponent",
        input: "x^-2",
        expectedoutput: exponent(vari("x"),negate(num(2)))
    }],
     "Number and Whitespace Handling": [{
        name: "Zero",
        input: "0",
        expectedoutput: num(0)
    },
    {
        name: "Leading zeros",
        input: "007",
        expectedoutput: num(7)
    },
    {
        name: "Decimal below one",
        input: "0.5",
        expectedoutput: num(0.5)
    },
    {
        name: "Surrounding spaces",
        input: "  x  ",
        expectedoutput: vari("x")
    },
    {
        name: "Spaces around operator",
        input: "x + y",
        expectedoutput: add(vari("x"),vari("y"))
    },
    {
        name: "Tab and newline between terms",
        input: "x\n+\ty",
        expectedoutput: add(vari("x"),vari("y"))
    }],
    "Unary Minus": [{
        name: "Double negation",
        input: "--x",
        expectedoutput: negate(negate(vari("x")))
    },
    {
        name: "Negated parentheses",
        input: "-(x+1)",
        expectedoutput: negate(add(vari("x"),num(1)))
    },
    {
        name: "Negated power",
        input: "-x^2",
        expectedoutput: negate(exponent(vari("x"),num(2)))
    },
    {
        name: "Negated base",
        input: "(-x)^2",
        expectedoutput: exponent(negate(vari("x")),num(2))
    },
    {
        name: "Negated numeric power",
        input: "-2^2",
        expectedoutput: negate(exponent(num(2),num(2)))
    },
    {
        name: "Negated power tower",
        input: "-x^y^z",
        expectedoutput: negate(exponent(vari("x"),exponent(vari("y"),vari("z"))))
    },
    {
        name: "Negative variable exponent",
        input: "2^-x",
        expectedoutput: exponent(num(2),negate(vari("x")))
    },
    {
        name: "Negative exponent that is a power",
        input: "2^-3^2",
        expectedoutput: exponent(num(2),negate(exponent(num(3),num(2))))
    },
    {
        name: "Negative factor",
        input: "2*-x",
        expectedoutput: multiply(num(2),negate(vari("x")))
    },
    {
        name: "Negative divisor",
        input: "x/-y",
        expectedoutput: divide(vari("x"),negate(vari("y")))
    },
    {
        name: "Subtracting a negative",
        input: "x--y",
        expectedoutput: subtract(vari("x"),negate(vari("y")))
    },
    {
        name: "Adding a negative",
        input: "x+-y",
        expectedoutput: add(vari("x"),negate(vari("y")))
    }],
    "Precedence and Associativity": [{
        name: "Power before implicit multiplication",
        input: "x^2y",
        expectedoutput: multiply(exponent(vari("x"),num(2)),vari("y"))
    },
    {
        name: "Coefficient with power",
        input: "2x^2",
        expectedoutput: multiply(num(2),exponent(vari("x"),num(2)))
    },
    {
        name: "Division then implicit multiplication",
        input: "x/2y",
        expectedoutput: multiply(divide(vari("x"),num(2)),vari("y"))
    },
    {
        name: "Division then multiplication",
        input: "a/b*c",
        expectedoutput: multiply(divide(vari("a"),vari("b")),vari("c"))
    },
    {
        name: "Multiplication then division",
        input: "a*b/c",
        expectedoutput: divide(multiply(vari("a"),vari("b")),vari("c"))
    },
    {
        name: "Mixed multiplication and division chain",
        input: "x*y/z*w",
        expectedoutput: multiply(divide(multiply(vari("x"),vari("y")),vari("z")),vari("w"))
    },
    {
        name: "Right associative power without parentheses",
        input: "x^2^3",
        expectedoutput: exponent(vari("x"),exponent(num(2),num(3)))
    },
    {
        name: "Power of a power with parentheses",
        input: "(x^2)^3",
        expectedoutput: exponent(exponent(vari("x"),num(2)),num(3))
    },
    {
        name: "Subtraction then addition",
        input: "x-y+z",
        expectedoutput: add(subtract(vari("x"),vari("y")),vari("z"))
    },
    {
        name: "Addition then subtraction",
        input: "x+y-z",
        expectedoutput: subtract(add(vari("x"),vari("y")),vari("z"))
    }],
    "Nesting and Chains": [{
        name: "Deeply nested parentheses",
        input: "((((x))))",
        expectedoutput: vari("x")
    },
    {
        name: "Long sum is left nested",
        input: "x+x+x+x",
        expectedoutput: add(add(add(vari("x"),vari("x")),vari("x")),vari("x"))
    }],
    "Invalid Inputs": [{
        name: "Mismatched Parentheses Right",
        input: "(x+y"
    },
    {
        name: "Empty Input",
        input: ""
    },
    {
        name: "Missing Operand Right",
        input: "x-"
    },
    {
        name: "Missing operand left",
        input: "+y"
    },
    {
        name: "Only Operator",
        input: "+"
    },
    {
        name: "Mismatched Parentheses left",
        input: "x+y)"
    },
    {
        name: "Empty Parentheses",
        input: "()"
    },
    {
        name: "Double Operators",
        input: "x**y"
    },
    {
        name: "Empty Function",
        input: "sin()"
    },
    {
        name:"Invalid Char",
        input: "x@y"
    },
    {
        name: "Trailing power operator",
        input: "x^"
    },
    {
        name: "Leading power operator",
        input: "^x"
    },
    {
        name: "Leading multiplication",
        input: "*x"
    },
    {
        name: "Leading division",
        input: "/x"
    },
    {
        name: "Trailing division",
        input: "x/"
    },
    {
        name: "Double division",
        input: "x//y"
    },
    {
        name: "Double power",
        input: "x^^y"
    },
    {
        name: "Addition then multiplication",
        input: "x+*y"
    },
    {
        name: "Multiplication then addition",
        input: "x*+y"
    },
    {
        name: "Subtraction then unary plus",
        input: "x-+y"
    },
    {
        name: "Power with no exponent",
        input: "2^"
    },
    {
        name: "Lone left parenthesis",
        input: "("
    },
    {
        name: "Lone right parenthesis",
        input: ")"
    },
    {
        name: "Implicit multiplication into nothing",
        input: "x("
    },
    {
        name: "Variable and empty parentheses",
        input: "x()"
    },
    {
        name: "Empty parentheses and variable",
        input: "()x"
    },
    {
        name: "Reversed parentheses",
        input: ")("
    },
    {
        name: "Extra right parenthesis before a group",
        input: "x)(y"
    },
    {
        name: "Function name alone",
        input: "sin"
    },
    {
        name: "Function with open parenthesis only",
        input: "sin("
    },
    {
        name: "Function with unclosed argument",
        input: "sin(x"
    },
    {
        name: "Function without parentheses",
        input: "sinx"
    },
    {
        name: "Function with a space instead of parentheses",
        input: "sin x"
    },
    {
        name: "Power written between name and argument",
        input: "sin^2(x)"
    },
    {
        name: "Unsupported hyperbolic function",
        input: "sinh(x)"
    },
    {
        name: "Trailing decimal point",
        input: "3."
    },
    {
        name: "Leading decimal point",
        input: ".5"
    },
    {
        name: "Two decimal points",
        input: "1.2.3"
    },
    {
        name: "Whitespace only",
        input: "   "
    },
    {
        name: "Absolute value bars",
        input: "|x|"
    },
    {
        name: "Superscript character",
        input: "x²"
    },
    {
        name: "Multiplication sign character",
        input: "2×3"
    },
    {
        name: "Unicode minus sign",
        input: "x−y"
    },
    {
        name: "Square brackets",
        input: "[x]"
    },
    {
        name: "Comma",
        input: "x,y"
    },
    {
        name: "Equals sign",
        input: "x=y"
    }]
}