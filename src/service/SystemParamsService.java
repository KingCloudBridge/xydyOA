package service;

import java.util.List;

public interface SystemParamsService
{
	
	/**
	 * 获得功能参数列表
	 * 
	 * @return
	 */
	public List<Object[]> getSystemParams(String subsys_id);
	
	/**
	 * 更新应行状态
	 * 
	 * @param code
	 * @param runFlag
	 * @return
	 */
	public boolean updateParamsRunFlag(String code, String runFlag);
	
	/**
	 * 查询应行状态
	 * 
	 * @param code
	 * @return
	 */
	public String getParamsRunFlag(String code);
	
}
