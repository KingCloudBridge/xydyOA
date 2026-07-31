package service;

import java.util.List;
import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import dao.SystemParamsDao;

public class SystemParamsServiceImpl implements SystemParamsService
{
	private static final Log	log	= LogFactory.getLog(SystemParamsServiceImpl.class);
	private SystemParamsDao		sysParamsDao;
	
	public void setSysParamsDao(SystemParamsDao sysParamsDao)
	{
		this.sysParamsDao = sysParamsDao;
	}
	
	public List<Object[]> getSystemParams(String subsys_id)
	{
		return sysParamsDao.getSystemParams(subsys_id);
	}
	
	public boolean updateParamsRunFlag(String code, String runFlag)
	{
		boolean flag = true;
		try
		{
			flag = sysParamsDao.updateParamsRunFlag(code, runFlag);
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("更新应行状态失败！");
			flag = false;
		}
		return flag;
	}
	
	public String getParamsRunFlag(String code)
	{
		return sysParamsDao.getParamsRunFlag(code);
	}
	
}
