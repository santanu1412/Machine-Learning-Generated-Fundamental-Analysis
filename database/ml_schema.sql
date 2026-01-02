CREATE DATABASE IF NOT EXISTS stock_ml_db;
USE stock_ml_db;

CREATE TABLE IF NOT EXISTS stock_ml_insights (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ticker VARCHAR(10) NOT NULL UNIQUE,
    company_name VARCHAR(255),
    analysis_score FLOAT,
    pros_cons_data JSON,
    debt_to_equity FLOAT,
    roi_percentage FLOAT,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO stock_ml_insights (ticker, company_name, analysis_score, debt_to_equity, roi_percentage) 
VALUES ('RELIANCE', 'Reliance Industries', 85.5, 0.08, 15.3);
