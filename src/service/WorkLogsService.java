package service;

import java.util.Map;

import util.PageBean;
import dictinfo.WorkLogs;

public interface WorkLogsService
{
	
	public WorkLogs getWorkLog(int id);
	
	public void add(WorkLogs e);
	
	public void update(WorkLogs u);
	
	public void delLog(int id);
	//查询销售费用明细
	@SuppressWarnings("unchecked")
	public PageBean getWorkLogFee(int pageSize, int pageNo, Map<String,String> map);
	//查询工作日志
	@SuppressWarnings("unchecked")
	public PageBean getWorkLog(int pageSize, int pageNo, Map<String,String> map);
	
	@SuppressWarnings("unchecked")
	public PageBean getJson();
	
	public WorkLogs downloadImg(int id);
}
