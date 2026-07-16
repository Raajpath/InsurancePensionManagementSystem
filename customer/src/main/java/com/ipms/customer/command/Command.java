package com.ipms.customer.command;

public interface Command<T> {
    T execute();
}
