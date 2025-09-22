using System;
using System.IO;
using Microsoft.Extensions.Logging;

namespace ControleCursos.Infrastructure.Logging
{
    public class ErrorLogger
    {
        private readonly string _logFilePath;

        public ErrorLogger(string logFilePath)
        {
            _logFilePath = logFilePath;
        }

        public void LogError(Exception ex)
        {
            var logMessage = $"{DateTime.UtcNow}: {ex.Message}{Environment.NewLine}{ex.StackTrace}";
            File.AppendAllText(_logFilePath, logMessage + Environment.NewLine);
        }
    }
}