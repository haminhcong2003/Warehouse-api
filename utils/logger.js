// logger.js
import winston from "winston";
import { ElasticsearchTransport } from "winston-elasticsearch";

const esTransportOpts = {
  level: "info",
  clientOpts: { node: "http://localhost:9200" }, // Elasticsearch URL
  indexPrefix: "my-warehouse-logs", // tên index trên Elasticsearch
};

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: "logs/error.log", level: "error" }),
    new winston.transports.File({ filename: "logs/combined.log" }),
    new winston.transports.Console(),
    new ElasticsearchTransport(esTransportOpts), // Đẩy log về Elasticsearch
  ],
});

export default logger;
