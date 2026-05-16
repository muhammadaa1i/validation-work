CREATE TABLE
    products (
        id BIGSERIAL NOT NULL PRIMARY KEY,
        name VARCHAR(60) NOT NULL,
        count VARCHAR(60) NOT NULL,
        size VARCHAR(60) NOT NULL,
        type_id VARCHAR(60) NOT NULL
    );

CREATE TABLE
    types (
        id BIGSERIAL NOT NULL PRIMARY KEY,
        title VARCHAR(60) NOT NULL
    );

CREATE TABLE
    cart (
        id BIGSERIAL NOT NULL PRIMARY KEY,
        product_id BIGINT NOT NULL UNIQUE REFERENCES products(id) ON DELETE CASCADE,
        quantity INTEGER NOT NULL DEFAULT 1
    );

CREATE TABLE
    users (
        id BIGSERIAL NOT NULL PRIMARY KEY,
        username VARCHAR(60) NOT NULL,
        email VARCHAR(60) NOT NULL,
        password NUMERIC(255) NOT NULL
    );