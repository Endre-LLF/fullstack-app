#!/bin/bash

# Check if running with sudo
if [ "$EUID" -ne 0 ]; then 
    echo "Please run with sudo"
    exit 1
fi

# Add the custom domain to hosts file if it doesn't exist
if ! grep -q "www.myapplication-ve.com" /etc/hosts; then
    echo "127.0.0.1 www.myapplication-ve.com" >> /etc/hosts
    echo "Added www.myapplication-ve.com to hosts file"
else
    echo "Domain already exists in hosts file"
fi