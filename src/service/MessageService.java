package service;

import util.PageBean;


public interface MessageService
{
	@SuppressWarnings("unchecked")
	public PageBean getMessageRecordPage(final int pageSize, final int pageNo, final String empcode,final String fromdate,final String thrudate);
}