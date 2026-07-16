package com.ipms.web;

import com.google.gwt.core.client.EntryPoint;
import com.google.gwt.user.client.ui.RootPanel;
import com.ipms.web.ui.Dashboard;

public class InsurancePensionManagement implements EntryPoint {
    @Override
    public void onModuleLoad() {
        RootPanel.get().add(new Dashboard());
    }
}
