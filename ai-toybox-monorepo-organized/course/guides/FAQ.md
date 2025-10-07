# ❓ FAQ

**Q: Do I need SendGrid to deploy?**  
A: No. The site + API work without it; weekly emails require SendGrid.

**Q: The API shows [] — is that fine?**  
A: Yes, that means it’s running. Weekly jobs will add data over time.

**Q: What if Voice Search doesn’t work?**  
A: Some browsers don’t support the Web Speech API. Try Chrome/Edge/Safari desktop.

**Q: How do I change the weekly tools list?**  
A: Edit your GitHub `data/new-tools.json`. The Monday job will pick it up.
