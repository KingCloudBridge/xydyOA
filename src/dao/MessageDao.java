package dao;

import project.MessageRecord;
import util.PageBean;

public interface MessageDao
{	
	@SuppressWarnings("unchecked")
	public PageBean getMessageRecordPage( int pageSize,  int pageNo,  String empcode, String fromdate, String thrudate);
	
	public void saveMessageRecord(MessageRecord m);
	
	public void updateMessageRecord(MessageRecord m);
}