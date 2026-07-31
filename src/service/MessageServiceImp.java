package service;

import util.PageBean;
import dao.MessageDao;


public class MessageServiceImp implements MessageService
{

	private MessageDao messageDao;

	public void setMessageDao(MessageDao messageDao)
	{
		this.messageDao = messageDao;
	}

	@SuppressWarnings("unchecked")
	@Override
	public PageBean getMessageRecordPage(int pageSize, int pageNo,
			String empcode, String fromdate, String thrudate)
	{
		// TODO Auto-generated method stub
		return messageDao.getMessageRecordPage(pageSize, pageNo, empcode, fromdate, thrudate);
	}
}