package service;

import java.sql.Timestamp;
import java.util.Date;
import java.util.Map;

import util.PageBean;
import dao.WorkLogsDao;
import dictinfo.WorkLogs;

public class WorkLogsServiceImpl implements WorkLogsService
{
	private WorkLogsDao	workLogsDao;
	
	public WorkLogsDao getWorkLogsDao()
	{
		return workLogsDao;
	}
	
	public void setWorkLogsDao(WorkLogsDao workLogsDao)
	{
		this.workLogsDao = workLogsDao;
	}
	
	public WorkLogs getWorkLog(int id)
	{
		return workLogsDao.getWorkLog(id);
	}
	
	public void add(WorkLogs workLog)
	{
		workLog.setCreate_time(new Timestamp(new Date().getTime()));
		workLogsDao.add(workLog);
	}
	
	public void delLog(int id)
	{
		workLogsDao.delLog(id);
	}
	
	public void update(WorkLogs u)
	{
		WorkLogs w = workLogsDao.getWorkLog(u.getId());
		w.setAgency_code(u.getAgency_code());
		w.setCont_code(u.getCont_code());
		w.setLog_title(u.getLog_title());
		w.setLog_content(u.getLog_content());
		if (null != u.getAttatch_url())
		{
			// w.setAttatch_ment(u.getAttatch_ment());
			w.setAttatch_url(u.getAttatch_url());
			w.setAttatch_type(u.getAttatch_type());
		}
		workLogsDao.update(w);
	}
	
	public WorkLogs downloadImg(int id)
	{
		return workLogsDao.downloadImg(id);
	}
	@SuppressWarnings("unchecked")
	public PageBean getWorkLogFee(int pageSize, int pageNo, Map<String,String> map)
	{
		return workLogsDao.getWorkLogFee(pageSize, pageNo, map);
	}
	@SuppressWarnings("unchecked")
	public PageBean getWorkLog(int pageSize, int pageNo, Map<String,String> map)
	{
		return workLogsDao.getWorkLog(pageSize, pageNo, map);
	}
	
	@SuppressWarnings("unchecked")
	public PageBean getJson()
	{
		return workLogsDao.getJson();
	}
}
