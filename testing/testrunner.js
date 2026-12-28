import {parseText} from "../src/parser.js";
import {derive} from "../src/differentiation.js";
import {simplify, collectTerms} from "../src/simplification.js";
import {isSame, printAST} from "../src/astUtils.js";
import {calculate} from "../src/index.js";
import {derivativeCheck} from "../src/derivativeCheck.js";
import {parserTests} from "./parserTests.js";
import {differentiationTests} from "./differentiationTests.js";
import {simplificationTests} from "./simplificationTests.js";

function main() {
    let totalPassed=0;
    let totalFailed=0;
    console.log("--------------------\nRunning Parser Tests\n--------------------");
    for (let testCategory of Object.keys(parserTests)){
        let passed=0;
        let failed=0;
        console.log("\n" + testCategory + ":");
        if (testCategory==="Invalid Inputs"){
            for (let test of parserTests[testCategory]){
                try {
                    const result=parseText(test.input);
                    console.log("FAIL "+test.name+"\ninput: "+test.input+"\nexpected: Error\nresult: "+printAST(result));
                    totalFailed++;
                    failed++;
                }
                catch (error){
                    console.log("PASS "+test.name);
                    passed++;
                    totalPassed++;
                }
            }
        }
        else {
            for (let test of parserTests[testCategory]){
                const result=parseText(test.input);
                if (!isSame(test.expectedoutput,result)){
                    console.log("FAIL "+test.name+"\ninput: "+test.input+"\nexpected: "+printAST(test.expectedoutput)+"\nresult: "+printAST(result));
                    totalFailed++;
                    failed++;
                }
                else {
                    console.log("PASS "+test.name);
                    totalPassed++;
                    passed++;
                }
            }
        }
        console.log("Completed "+testCategory+" tests. Passed: "+passed+", Failed: "+failed+", Success Rate: "+String(passed/(passed+failed)*100).slice(0,5)+"%");
    }
    console.log("Parser tests completed. Passed: "+totalPassed+", Failed: "+totalFailed+", Success Rate: "+String(totalPassed/(totalPassed+totalFailed)*100).slice(0,5)+"%"); 

    console.log("\n--------------------\nRunning Derivative Tests\n--------------------");
    for (let testCategory of Object.keys(differentiationTests)){
        let passed=0;
        let failed=0;
        console.log("\n" + testCategory + ":");
        for (let test of differentiationTests[testCategory]){
            const original=parseText(test.input);
            let minpoints=7;
            if (test.minPoints!==undefined){
                minpoints=test.minPoints;
            }
            let differentiatingVar="x";
            if (test.variable!==undefined){
                differentiatingVar=test.variable;
            }
            const derivative=derive(original, differentiatingVar);
            const testResult=derivativeCheck(derivative, original, differentiatingVar, minpoints);
            if(testResult.passed===false){
                console.log("FAIL "+test.name+"\n"+JSON.stringify(testResult.counts)+"\n"+testResult.reason);
                totalFailed++;
                failed++;
            }
            else {
                console.log("PASS "+test.name);
                totalPassed++;
                passed++;
            }
        }
        console.log("Completed "+testCategory+" tests. Passed: "+passed+", Failed: "+failed+", Success Rate: "+String(passed/(passed+failed)*100).slice(0,5)+"%");
    }
    console.log("Derivative tests completed. Passed: "+totalPassed+", Failed: "+totalFailed+", Success Rate: "+String(totalPassed/(totalPassed+totalFailed)*100).slice(0,5)+"%");

    console.log("\n--------------------\nRunning Simplification Tests\n--------------------");
    for (let testCategory of Object.keys(simplificationTests)){
        let passed=0;
        let failed=0;
        console.log("\n" + testCategory + ":");
        if (testCategory==="Known Limitations"){
            console.warn("Skipping Known Limitations tests");
            continue;
        }
        for (let test of simplificationTests[testCategory]){
            let result;
            if (test.stage==="simplify"){
                result=simplify(test.input);
            }
            else if (test.stage==="collectTerms"){
                result=collectTerms(test.input);
            }
            else {
                result=simplify(test.input);
                let prevResult;
                let iterations=0;
                const maxIterations=10;
                do {
                    prevResult=result;
                    result=simplify(collectTerms(result));
                    iterations++
                } while (!isSame(prevResult,result) && iterations<maxIterations);
            }
            if (!isSame(test.expectedoutput,result)){
                console.log("FAIL "+test.name+"\ninput: "+printAST(test.input)+"\nexpected: "+printAST(test.expectedoutput)+"\nresult: "+printAST(result));
                totalFailed++;
                failed++;
            }
            else {
                console.log("PASS "+test.name);
                totalPassed++;
                passed++;
            }
        }
        console.log("Completed "+testCategory+" tests. Passed: "+passed+", Failed: "+failed+", Success Rate: "+String(passed/(passed+failed)*100).slice(0,5)+"%");
    }
    console.log("Simplification tests completed. Passed: "+totalPassed+", Failed: "+totalFailed+", Success Rate: "+String(totalPassed/(totalPassed+totalFailed)*100).slice(0,5)+"%");

}

main();