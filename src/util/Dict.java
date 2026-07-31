package util;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.ProceedingJoinPoint;

import task.DictTask;

public class Dict
{
	private DictTask	dictTask;
	
	public void setDictTask(DictTask dictTask)
	{
		this.dictTask = dictTask;
	}
	
	public void doAfter(JoinPoint jp)
	{
		System.out.println("log Ending method: " + jp.getTarget().getClass().getName() + "." + jp.getSignature().getName());
		try
		{
			dictTask.cacheBean(jp.getSignature().getName().replace("save", "").replace("update", "").replace("del", ""));
			String a = jp.getSignature().getName().replace("save", "").replace("update", "").replace("del", "");
			if (a.equals("CAgency"))
			{
				dictTask.cacheBean("AgecyFilter");
				dictTask.cacheBean("CBuyers");
				dictTask.cacheBean("DictSupplierData");
				dictTask.cacheBean("CAgency");
			}
			if (a.equals("Contacts"))
			{
				dictTask.cacheBean("ContactsFilter");
			}
		} catch (Exception e)
		{
			dictTask.cacheAllBean();
			e.printStackTrace();
		}
	}
	
	public Object doAround(ProceedingJoinPoint pjp) throws Throwable
	{
		long time = System.currentTimeMillis();
		Object retVal = pjp.proceed();
		time = System.currentTimeMillis() - time;
		System.out.println("process time: " + time + " ms");
		return retVal;
		// return null;
	}
	
	public void doBefore(JoinPoint jp)
	{
		// System.out.println("log Begining method: " +
		// jp.getTarget().getClass().getName() + "." +
		// jp.getSignature().getName());
	}
	
	public void doThrowing(JoinPoint jp, Throwable ex)
	{
		// System.out.println("method " + jp.getTarget().getClass().getName() +
		// "." + jp.getSignature().getName() + " throw exception");
		// System.out.println(ex.getMessage());
	}
}
