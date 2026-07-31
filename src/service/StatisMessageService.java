package service;

import financial.StatisMessage;

public interface StatisMessageService
{
	
	public void saveStatisMessage(StatisMessage sm);
	
	public int getSatisMessage(String empCode);
}
