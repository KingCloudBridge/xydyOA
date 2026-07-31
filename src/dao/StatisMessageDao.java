package dao;

import financial.StatisMessage;

public interface StatisMessageDao
{
	
	public void saveStatisMessage(StatisMessage sm);
	
	public int getSatisMessage(String empCode);
}
