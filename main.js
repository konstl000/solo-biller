'use strict'
import puppeteer from 'puppeteer';
import { S3Client, GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3';
import { createWriteStream, createReadStream } from 'fs';
import { pipeline } from 'stream';
import { promisify } from 'util';
import { readFile } from 'fs/promises';

const urlPrefix = 'http://localhost:5173/';
const maxAttemptsGetAndPrint = process.env["MAX_ATTEMPTS_GET_AND_PRINT"];
const getAndPrintInterval = process.env["GET_AND_PRINT_INTERVAL"];
const mode = process.env["MODE"];

const pathMap = {
  "billing": {
    "bill": "Abrechnung",
    "labor": "Lohnkosten",
  },
  "budget": {
    "budget": "Wirtschaftsplan",
  }
};

const jsonPath = {
  "billing": "./src/lib/bill.json",
  "budget": "./src/lib/budgets.json",
};

const mapKeys = {
  "billing": "bills",
  "budget": "budgets"
};

async function sleep(interval) {
  return new Promise((resolve, reject)=>{
    setTimeout(()=>{
      resolve(true);
    }, interval);
  });
}

async function getBill(s3Client, bucket){
  let key = process.env["SRC_KEY"];
  
  const streamPipeline = promisify(pipeline);

  const { Body } = await s3Client.send(
    new GetObjectCommand({
      Bucket: bucket,
      Key: key,
    }),
  );
  await streamPipeline(Body, createWriteStream(jsonPath[mode])); //we need the file for the renderer, but also to have it in memory ...
  const data = await readFile(jsonPath[mode], 'utf-8');
  return JSON.parse(data);
}

async function uploadBill(s3Client, bucket, key, fileName){
  const uploadParams = {
    Bucket: bucket,
    Key: key,
    ContentType: 'application/pdf',
    Body: createReadStream(fileName), // Node.js stream
  };
  await s3Client.send(new PutObjectCommand(uploadParams));
}

async function getAndPrintWrapper(browser, addr, fileName, currentAttempt = 0) {
  try {
    await getAndPrint(browser, addr, fileName);
  } catch(e) {
    console.log(currentAttempt + 1, "attempt failed, will retry in", getAndPrintInterval, "milliseconds");
    await sleep(getAndPrintInterval);
    if (currentAttempt < maxAttemptsGetAndPrint) {
      await getAndPrintWrapper(browser, addr, fileName, currentAttempt + 1);
    } else {
      console.log(maxAttemptsGetAndPrint, "unsuccessful attempts, giving up ...");
    }
  }
}

async function getAndPrint(browser, addr, fileName) {
  const page = await browser.newPage();
  await page.goto(addr);
  let watchdog = page.waitForFunction('document.body.innerText.match(/Gesamtübersicht/,"ims") != null');
  await watchdog;
  await page.pdf({
    path: fileName,
    format: 'A4',
    printBackground: true,
    margin: {
      top: '10mm',
      bottom: '10mm',
      left: '10mm',
      right: '10mm'
    }
  });
}

function getNumberOfUniqueAddresses(owners){
  let knownAddresses = [];
  let uniqueAddresses = 0;
  owners.forEach((o)=>{
    o.addresses.forEach((a) => {
      if(knownAddresses.indexOf(a) == -1) {
        knownAddresses.push(a);
        uniqueAddresses += 1;
      }
    });
  });
  return uniqueAddresses;
}

async function main() {
  let bucket = process.env["BUCKET"];
  let destPrefix = process.env["DEST_PREFIX"];
  let distFolder = process.env["DIST_FOLDER"];
  let year = process.env["YEAR"];
  const s3Client = new S3Client({});
  let collection = await getBill(s3Client, bucket);
  const browser = await puppeteer.launch({
     "args": [
      "--no-sandbox"
    ],
    executablePath: '/usr/local/bin/chromium',
    headless: "new"
  });
  for (let index in collection[mapKeys[mode]]){
    let billUnit = collection[mapKeys[mode]][index].unit;
    let numberOfAddresses = getNumberOfUniqueAddresses(collection[mapKeys[mode]][index].owners);
    for (let i=0; i<numberOfAddresses; i++) {
      console.log(`processing ${billUnit} ${i} ...`);
      for (let path in pathMap[mode]) {
        let fileName = `${pathMap[mode][path]}-${year}-W${billUnit}-${i}.pdf`;
        await getAndPrintWrapper(browser, `${urlPrefix}${path}/${billUnit}/${year}/${i}`, fileName, 0);
        await uploadBill(s3Client, bucket, `${destPrefix}${billUnit}/${distFolder}/${fileName}`, fileName);
      }
      console.log(`done with ${billUnit} ${i} ...`);
    }
    console.log(`done with all tasks for ${index}`);
  }
  console.log("done with the distribution");
  await browser.close();  
}

(async () => {
  await main();
})();
