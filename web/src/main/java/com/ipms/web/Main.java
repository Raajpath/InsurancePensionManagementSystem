package com.ipms.web;

import org.eclipse.jetty.server.Server;
import org.eclipse.jetty.webapp.WebAppContext;

public class Main {

    public static void main(String[] args) throws Exception {

        org.h2.tools.Server.createWebServer("-web", "-webPort", "8082").start();
        Server server = new Server(8080);
        WebAppContext context = new WebAppContext();
        context.setContextPath("/");
        context.setWar("src/main/webapp");
        server.setHandler(context);
        server.start();
        server.join();

    }
}
