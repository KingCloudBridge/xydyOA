package service;

import dao.StatisMessageDao;
import financial.StatisMessage;

public class StatisMessageServiceImp implements StatisMessageService
{
	private StatisMessageDao	statisMessageDao;
	
	public void setStatisMessageDao(StatisMessageDao statisMessageDao)
	{
		this.statisMessageDao = statisMessageDao;
	}
	
	public void saveStatisMessage(StatisMessage sm)
	{
		statisMessageDao.saveStatisMessage(sm);
	}
	
	public int getSatisMessage(String empCode)
	{
		return statisMessageDao.getSatisMessage(empCode);
	}
}
